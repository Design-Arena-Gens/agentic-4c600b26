export default function HomePage() {
  return (
    <main
      style={{
        display: "grid",
        placeItems: "center",
        minHeight: "100vh",
        padding: "2rem",
      }}
    >
      <section
        style={{
          width: "100%",
          maxWidth: 900,
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: 16,
          boxShadow:
            "0 10px 30px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05)",
          padding: "2.5rem",
          backdropFilter: "blur(8px)",
        }}
      >
        <h1
          style={{
            margin: 0,
            fontSize: "3rem",
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
          }}
        >
          Bonjour ??
        </h1>
        <p
          style={{
            marginTop: "1rem",
            fontSize: "1.125rem",
            color: "rgba(230,232,238,0.85)",
          }}
        >
          Ceci est une application Next.js minimale, pr?te pour Vercel.
        </p>
        <div style={{ marginTop: "2rem", display: "flex", gap: "0.75rem" }}>
          <a
            href="https://nextjs.org/docs"
            style={{
              textDecoration: "none",
              padding: "0.75rem 1rem",
              borderRadius: 10,
              border: "1px solid rgba(255,255,255,0.12)",
              color: "#e6e8ee",
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))",
            }}
          >
            Documentation Next.js
          </a>
          <a
            href="https://vercel.com/docs"
            style={{
              textDecoration: "none",
              padding: "0.75rem 1rem",
              borderRadius: 10,
              border: "1px solid rgba(255,255,255,0.12)",
              color: "#e6e8ee",
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))",
            }}
          >
            Documentation Vercel
          </a>
        </div>
      </section>
    </main>
  );
}

