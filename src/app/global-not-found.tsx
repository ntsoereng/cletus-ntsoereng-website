import "@fontsource-variable/dm-sans/index.css";
import "./globals.css";
import NotFound from "./(site)/not-found";

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <head>
        <title>Page Not Found — Cletus Ntsoereng</title>
        <meta name="robots" content="noindex, nofollow" />
      </head>
      <body>
        <NotFound />
      </body>
    </html>
  );
}
