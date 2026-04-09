import Link from "next/link";

const featureCards = [
  {
    title: "UI Clarity",
    text: "Design clean sections with readable typography and balanced spacing.",
  },
  {
    title: "Reusable Layouts",
    text: "Build once and scale to multiple pages without losing consistency.",
  },
  {
    title: "Smooth Navigation",
    text: "Link routes clearly so users can move between pages quickly.",
  },
];

const routeLinks = ["/page1", "/page2", "/page3", "/page4", "/page5"];

export default function PageTwo() {
  return (
    <main
      style={{
        minHeight: "100vh",
        height: "100vh",
        overflowY: "auto",
        overflowX: "hidden",
        WebkitOverflowScrolling: "touch",
        background:
          "radial-gradient(circle at 20% 20%, #6d28d9 0%, #1e1b4b 35%, #09090b 100%)",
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
          border: "1px solid rgba(255,255,255,0.15)",
          background: "linear-gradient(135deg, rgba(255,255,255,0.12), rgba(255,255,255,0.03))",
          backdropFilter: "blur(8px)",
          borderRadius: "24px",
          padding: "40px",
          boxShadow: "0 24px 60px rgba(0,0,0,0.35)",
        }}
      >
        <p style={{ margin: 0, color: "#c4b5fd", fontWeight: 600, letterSpacing: "0.08em" }}>
          ROUTE 2
        </p>
        <h1 style={{ fontSize: "clamp(2rem, 5vw, 4rem)", margin: "16px 0", lineHeight: 1.1 }}>
          Create Eye-Catching
          <br />
          Sections with Confidence
        </h1>
        <p
          style={{
            maxWidth: "760px",
            color: "#e9d5ff",
            fontSize: "1.1rem",
            lineHeight: 1.7,
            marginBottom: "28px",
          }}
        >
          This page keeps the same elegant style while offering different content so each route
          feels unique and attractive.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "16px",
          }}
        >
          {featureCards.map((card) => (
            <article
              key={card.title}
              style={{
                border: "1px solid rgba(255,255,255,0.12)",
                background: "rgba(30, 27, 75, 0.55)",
                borderRadius: "18px",
                padding: "20px",
              }}
            >
              <h2 style={{ margin: "0 0 8px", fontSize: "1.2rem" }}>{card.title}</h2>
              <p style={{ margin: 0, color: "#ddd6fe", lineHeight: 1.6 }}>{card.text}</p>
            </article>
          ))}
        </div>

        <div style={{ marginTop: "26px", display: "flex", flexWrap: "wrap", gap: "10px" }}>
          {routeLinks.map((route) => (
            <Link
              key={route}
              href={route}
              style={{
                padding: "10px 16px",
                borderRadius: "10px",
                textDecoration: "none",
                border: route === "/page2" ? "1px solid #a78bfa" : "1px solid rgba(255,255,255,0.2)",
                color: route === "/page2" ? "#ede9fe" : "#e2e8f0",
                background: route === "/page2" ? "rgba(109,40,217,0.28)" : "rgba(15,23,42,0.45)",
                fontWeight: 600,
              }}
            >
              {route.replace("/", "").toUpperCase()}
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
