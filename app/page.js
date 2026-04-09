import Link from "next/link";

export default function Home() {
  const routeLinks = ["/page1", "/page2", "/page3", "/page4", "/page5"];

  return (
    <main
      style={{
        minHeight: "100vh",
        height: "100vh",
        overflowY: "auto",
        overflowX: "hidden",
        WebkitOverflowScrolling: "touch",
        background:
          "radial-gradient(circle at 40% 10%, #2563eb 0%, #1d4ed8 30%, #0f172a 85%)",
        color: "#f8fafc",
        fontFamily:
          "Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
        padding: "48px 24px",
      }}
    >
      <section
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          border: "1px solid rgba(255,255,255,0.14)",
          background: "linear-gradient(135deg, rgba(255,255,255,0.12), rgba(255,255,255,0.03))",
          backdropFilter: "blur(8px)",
          borderRadius: "24px",
          padding: "40px",
          boxShadow: "0 24px 60px rgba(0,0,0,0.35)",
        }}
      >
        <p style={{ margin: 0, color: "#bfdbfe", fontWeight: 600, letterSpacing: "0.08em" }}>
          HOME PAGE
        </p>
        <h1 style={{ fontSize: "clamp(2rem, 5vw, 4rem)", margin: "16px 0", lineHeight: 1.1 }}>
          Welcome to Your
          <br />
          Multi-Route App
        </h1>
        <p
          style={{
            maxWidth: "760px",
            color: "#dbeafe",
            fontSize: "1.1rem",
            lineHeight: 1.7,
            marginBottom: "28px",
          }}
        >
          This custom home page is designed to match the other attractive route pages and gives
          quick access to all sections of your application.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
            gap: "16px",
            marginBottom: "26px",
          }}
        >
          <article
            style={{
              border: "1px solid rgba(255,255,255,0.12)",
              background: "rgba(15, 23, 42, 0.55)",
              borderRadius: "18px",
              padding: "20px",
            }}
          >
            <h2 style={{ margin: "0 0 8px", fontSize: "1.2rem" }}>Attractive Interface</h2>
            <p style={{ margin: 0, color: "#bfdbfe", lineHeight: 1.6 }}>
              Clean visual structure with modern colors and spacing.
            </p>
          </article>
          <article
            style={{
              border: "1px solid rgba(255,255,255,0.12)",
              background: "rgba(15, 23, 42, 0.55)",
              borderRadius: "18px",
              padding: "20px",
            }}
          >
            <h2 style={{ margin: "0 0 8px", fontSize: "1.2rem" }}>Easy Navigation</h2>
            <p style={{ margin: 0, color: "#bfdbfe", lineHeight: 1.6 }}>
              Move across all pages instantly using dedicated route buttons.
            </p>
          </article>
          <article
            style={{
              border: "1px solid rgba(255,255,255,0.12)",
              background: "rgba(15, 23, 42, 0.55)",
              borderRadius: "18px",
              padding: "20px",
            }}
          >
            <h2 style={{ margin: "0 0 8px", fontSize: "1.2rem" }}>Scalable Design</h2>
            <p style={{ margin: 0, color: "#bfdbfe", lineHeight: 1.6 }}>
              Reuse the same style pattern as your project grows.
            </p>
          </article>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
          {routeLinks.map((route) => (
            <Link
              key={route}
              href={route}
              style={{
                padding: "10px 16px",
                borderRadius: "10px",
                textDecoration: "none",
                border: "1px solid rgba(255,255,255,0.25)",
                color: "#e2e8f0",
                background: "rgba(15,23,42,0.45)",
                fontWeight: 600,
              }}
            >
              Go to {route.replace("/", "").toUpperCase()}
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
