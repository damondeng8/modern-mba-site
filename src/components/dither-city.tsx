import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

const BAYER = [
  0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36, 14,
  46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22, 3, 35, 11, 43, 1, 33, 9, 41, 51, 19,
  59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23, 61, 29,
  53, 21,
].map((n) => n / 64);

const LEVELS = [24, 96, 168, 230];
const W = 640;
const H = 360;

function dither(data: Uint8ClampedArray, pulse: number) {
  const n = LEVELS.length - 1;
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4;
      const g = data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114;
      const lifted = g * 1.14 + 10 + pulse;
      const t = BAYER[(y & 7) * 8 + (x & 7)];
      const u = Math.min(n, Math.max(0, (lifted / 255) * n));
      const i0 = Math.min(n - 1, Math.floor(u));
      const v = u - i0 >= t ? LEVELS[i0 + 1] : LEVELS[i0];
      data[i] = v;
      data[i + 1] = v;
      data[i + 2] = v;
    }
  }
}

export function DitherCity() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    if (!canvas || !video || reduce) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;
    canvas.width = W;
    canvas.height = H;
    let raf = 0;
    let last = 0;
    let ready = false;

    const paint = (source: CanvasImageSource, pulse: number) => {
      ctx.drawImage(source, 0, 0, W, H);
      const img = ctx.getImageData(0, 0, W, H);
      dither(img.data, pulse);
      ctx.putImageData(img, 0, 0);
      if (!ready) {
        ready = true;
        canvas.classList.add("is-ready");
      }
    };

    const still = new Image();
    still.decoding = "async";
    still.src = "/stills/nyc-photo.jpg";
    still.onload = () => paint(still, 0);

    const draw = (t: number) => {
      raf = requestAnimationFrame(draw);
      if (t - last < 50) return;
      last = t;
      if (video.readyState < 2) return;
      paint(video, Math.sin(t / 1700) * 24);
    };

    const start = () => {
      void video.play().catch(() => undefined);
      raf = requestAnimationFrame(draw);
    };
    if (video.readyState >= 2) start();
    else video.addEventListener("loadeddata", start, { once: true });

    return () => {
      cancelAnimationFrame(raf);
      video.pause();
    };
  }, [reduce]);

  return (
    <div className="hero-media">
      <video
        ref={videoRef}
        className="hero-video-src"
        muted
        loop
        playsInline
        autoPlay
        preload="metadata"
        poster="/stills/nyc-photo.jpg"
      >
        <source src="/video/midtown.mp4" type="video/mp4" />
      </video>
      <img className="hero-photo" src="/stills/nyc-photo.jpg" alt="" />
      <canvas ref={canvasRef} className="dither-city" aria-hidden="true" />
      <img className="hero-print" src="/stills/nyc.jpg" alt="" />
      <img className="hero-dither-pulse" src="/stills/nyc-light.jpg" alt="" />
    </div>
  );
}
