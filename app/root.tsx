import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLocation,
} from "react-router";

import type { Route } from "./+types/root";
import "./app.css";

/**
 * The state every intro-animated element starts from. Declared here so it
 * is live on the first paint; GSAP then animates each one to its resting
 * value. Gated on `.js` so no-JS visitors get the resting state directly,
 * and overridden under reduced motion for the same reason.
 */
const CRITICAL_CSS = `
html, body { background: #000; }
.js .reveal { opacity: 0; transform: translateY(1.6rem); }
.js .hero-bar { opacity: 0.06; }
.js .hero-logo { opacity: 0; }
.js .site-shell { --light-level: 0; }
.js .hero-glow { opacity: 0; transform: scale(0.32); }
@media (prefers-reduced-motion: reduce) {
  .js .reveal { opacity: 1; transform: none; }
  .js .hero-bar { opacity: 0.3; }
  .js .hero-logo { opacity: 1; }
  .js .site-shell { --light-level: 1 !important; }
  .js .hero-glow { opacity: 1 !important; transform: none !important; }
}
`;

export const links: Route.LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap",
  },
  {
    rel: "icon",
    href: "/icon.svg",
  },
];

export function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { pathname } = useLocation();
  const lang = pathname.startsWith("/en") ? "en" : "no";
  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta
          name="business-profile-verification"
          content="5Mu6r4dIAKMhnZbNNwT5FNsN5YD9tRXoic-tk66yMyk"
        ></meta>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1"
        />
        {/* Runs before first paint so the pre-animation state below
            applies immediately — no flash of the resting values. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js')",
          }}
        />
        <Meta />
        <Links />
        {/* Critical, unlayered — wins over Tailwind utilities and is
            present on the very first paint, even before app.css. */}
        <style
          dangerouslySetInnerHTML={{ __html: CRITICAL_CSS }}
        />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({
  error,
}: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (
    import.meta.env.DEV &&
    error &&
    error instanceof Error
  ) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="pt-16 p-4 container mx-auto">
      <h1>{message}</h1>
      <p>{details}</p>
      {stack && (
        <pre className="w-full p-4 overflow-x-auto">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
