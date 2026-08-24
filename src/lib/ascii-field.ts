const RAMP = " .:-=+*#%@";

type AsciiOpts = {
  canvas: HTMLCanvasElement;
  src: string;
  background: string;
  ink: string;
  skipDark?: number;
  skipLight?: number;
  invert?: boolean;
  fit: "right" | "center";
  reduce: boolean;
  onReady?: () => void;
};

export function startAsciiField(opts: AsciiOpts) {
  const { canvas, src, background, ink, skipDark = -1, skipLight = 256, invert, fit, reduce, onReady } = opts;
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) return () => {};

  const img = new Image();
  img.decoding = "async";

  const sample = document.createElement("canvas");
  const sctx = sample.getContext("2d", { alpha: false, willReadFrequently: true });
  if (!sctx) return () => {};

  let raf = 0;
  let last = 0;
  let running = true;
  let ready = false;
  let visible = true;

  const layout = () => {
    const parent = canvas.parentElement;
    if (!parent) return { w: 0, h: 0, dpr: 1 };
    const dprCap = window.innerWidth <= 800 ? 1 : 1.25;
    const dpr = Math.min(dprCap, window.devicePixelRatio || 1);
    const w = Math.max(1, Math.floor(parent.clientWidth * dpr));
    const h = Math.max(1, Math.floor(parent.clientHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      sample.width = w;
      sample.height = h;
    }
    return { w, h, dpr };
  };

  const paint = (t: number) => {
    if (!img.complete || img.naturalWidth === 0) return false;
    const { w, h, dpr } = layout();
    if (w < 8 || h < 8) return false;

    sctx.fillStyle = background;
    sctx.fillRect(0, 0, w, h);

    if (fit === "center") {
      const box = Math.min(w, h) * 0.96;
      sctx.drawImage(img, (w - box) / 2, (h - box) / 2, box, box);
    } else {
      const boxH = h * 0.92;
      const boxW = boxH * (img.naturalWidth / img.naturalHeight);
      const dx = w - boxW - dpr * 4;
      const dy = Math.max(dpr * 8, (h - boxH) * 0.18);
      sctx.drawImage(img, dx, dy, boxW, boxH);
    }

    const pixels = sctx.getImageData(0, 0, w, h).data;
    const cellH = Math.max(8, Math.round(11 * dpr));
    const cellW = Math.max(5, Math.round(cellH * 0.56));
    const cols = Math.floor(w / cellW);
    const rows = Math.floor(h / cellH);
    const sweep = reduce ? 0.45 : 0.35 + 0.5 * (Math.sin(t / 2600) * 0.5 + 0.5);

    ctx.fillStyle = background;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = ink;
    ctx.font = `${cellH}px "SF Mono", ui-monospace, Menlo, monospace`;
    ctx.textBaseline = "bottom";

    const n = RAMP.length - 1;
    for (let row = 0; row < rows; row++) {
      const cy = Math.floor((row + 0.5) * cellH);
      const band = Math.exp(-((row / rows - sweep) ** 2) / 0.075) * (invert ? 18 : 26);
      for (let col = 0; col < cols; col++) {
        const cx = Math.floor((col + 0.5) * cellW);
        const i = (cy * w + cx) * 4;
        let v = pixels[i] * 0.299 + pixels[i + 1] * 0.587 + pixels[i + 2] * 0.114;
        if (v < skipDark || v > skipLight) continue;
        if (invert) v = Math.max(0, v - band);
        else v = Math.min(255, 16 + v * 1.05 + band);
        const tV = invert ? 255 - v : v;
        const idx = Math.min(n, Math.max(1, Math.floor((tV / 255) * n)));
        ctx.fillText(RAMP[idx], col * cellW, (row + 1) * cellH);
      }
    }

    if (!ready) {
      ready = true;
      canvas.classList.add("is-ready");
      onReady?.();
    }
    return true;
  };

  const loop = (t: number) => {
    if (!running) return;
    raf = requestAnimationFrame(loop);
    if (!ready) {
      paint(t);
      return;
    }
    if (reduce || !visible || document.hidden) return;
    const frameInterval = window.innerWidth <= 800 ? 110 : 80;
    if (t - last < frameInterval) return;
    last = t;
    paint(t);
  };

  const boot = () => {
    paint(0);
    if (!raf) raf = requestAnimationFrame(loop);
  };

  const kick = () => {
    const run = () => boot();
    if (img.decode) img.decode().then(run).catch(run);
    else run();
  };

  img.onload = kick;
  img.onerror = () => {
    img.onerror = null;
    img.src = `${src}?r=1`;
  };
  img.src = src;
  if (img.complete && img.naturalWidth > 0) kick();

  const ro = new ResizeObserver(() => paint(last));
  if (canvas.parentElement) ro.observe(canvas.parentElement);
  const visibilityObserver = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
    },
    { threshold: 0.01 },
  );
  if (canvas.parentElement) visibilityObserver.observe(canvas.parentElement);
  document.fonts?.ready?.then(() => paint(last));

  return () => {
    running = false;
    cancelAnimationFrame(raf);
    ro.disconnect();
    visibilityObserver.disconnect();
    img.onload = null;
    img.onerror = null;
  };
}
