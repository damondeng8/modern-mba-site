import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { SiteNav } from "@/components/site-nav";
import appCss from "../styles.css?url";

const APP_NAME = "Modern MBA";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: APP_NAME },
      {
        name: "description",
        content:
          "Timeless business case studies. Long-form videos on industries, down to financials, market dynamics, and economics.",
      },
      { name: "theme-color", content: "#141414" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
      {
        rel: "preload",
        href: "/stills/plutus-ascii.png",
        as: "image",
        media: "(max-width: 800px)",
      },
      {
        rel: "preload",
        href: "/stills/plutus-ascii-desktop.png",
        as: "image",
        media: "(min-width: 801px)",
      },
      { rel: "preload", href: "/stills/skyline-new-york.jpg", as: "image" },
      { rel: "preload", href: "/stills/skyline-chicago.jpg", as: "image" },
      { rel: "preload", href: "/stills/skyline-tokyo.jpg", as: "image" },
      { rel: "preload", href: "/stills/skyline-shenzhen.jpg", as: "image" },
      { rel: "preload", href: "/stills/skyline-los-angeles.jpg", as: "image" },
      { rel: "preload", href: "/stills/skyline-san-francisco.jpg", as: "image" },
      { rel: "preload", href: "/stills/skyline-dallas.jpg", as: "image" },
      { rel: "prefetch", href: "/stills/plutus.jpg", as: "image" },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
    ],
  }),
  component: RootDocument,
});

function RootDocument() {
  return (
    <html lang="en" className="antialiased" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <div className="grain" aria-hidden="true" />
          <SiteNav />
          <Outlet />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  );
}
