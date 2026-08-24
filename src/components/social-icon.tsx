export function SocialIcon({ name }: { name: "youtube" | "instagram" | "tiktok" | "x" }) {
  if (name === "youtube") {
    return (
      <svg viewBox="0 0 28 20" aria-hidden="true">
        <path
          d="M27.4 3.1A3.5 3.5 0 0 0 24.9.6C22.7 0 14 0 14 0S5.3 0 3.1.6A3.5 3.5 0 0 0 .6 3.1C0 5.3 0 10 0 10s0 4.7.6 6.9a3.5 3.5 0 0 0 2.5 2.5C5.3 20 14 20 14 20s8.7 0 10.9-.6a3.5 3.5 0 0 0 2.5-2.5C28 14.7 28 10 28 10s0-4.7-.6-6.9z"
          fill="currentColor"
        />
        <path d="M11.2 14.3 18.5 10l-7.3-4.3z" fill="var(--color-paper)" />
      </svg>
    );
  }
  if (name === "instagram") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="1.5" y="1.5" width="21" height="21" rx="6" fill="none" stroke="currentColor" strokeWidth="2.1" />
        <circle cx="12" cy="12" r="5.1" fill="none" stroke="currentColor" strokeWidth="2.1" />
        <circle cx="18.1" cy="5.9" r="1.5" fill="currentColor" />
      </svg>
    );
  }
  if (name === "tiktok") {
    return (
      <svg viewBox="0 0 28 28" aria-hidden="true">
        <path
          d="M16.9 1.5h3.5a6.4 6.4 0 0 0 5.6 5.6v3.5a9.8 9.8 0 0 1-5.5-1.8v7.6a7.4 7.4 0 1 1-7.4-7.4c.4 0 .7 0 1 .1v3.6a3.9 3.9 0 1 0 2.8 3.7z"
          fill="currentColor"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M18.9 1.153h3.682l-8.042 9.192L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.833L0 1.153h7.594l5.243 6.932zM17.61 20.644h2.039L6.486 3.24H4.298z"
        fill="currentColor"
      />
    </svg>
  );
}
