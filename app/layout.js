export const metadata = {
  title: "Bienvenue",
  description: "Simple Next.js app d?ploy?e sur Vercel",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body
        style={{
          margin: 0,
          fontFamily:
            "Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, Noto Sans, Apple Color Emoji, Segoe UI Emoji",
          background:
            "radial-gradient(1200px 600px at 10% 10%, #0b3d91 0%, transparent 60%), radial-gradient(1000px 500px at 90% 0%, #6a00f4 0%, transparent 50%), linear-gradient(180deg, #0b1220 0%, #0b1220 100%)",
          color: "#e6e8ee",
          minHeight: "100vh",
        }}
      >
        {children}
      </body>
    </html>
  );
}

