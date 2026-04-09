import Link from "next/link";

const featureCards = [
  {
    title: "Consistent Branding",
    text: "Keep one design language across pages so users trust your product.",
  },
  {
    title: "Better UX",
    text: "Help users understand where they are with active route highlighting.",
  },
  {
    title: "Scalable Foundation",
    text: "Start simple now and expand this structure into bigger applications.",
  },
];

const routeLinks = ["/page1", "/page2", "/page3", "/page4", "/page5"];

export default function PageFour() {
  return (
    <main
      style={{
        minHeight: "100vh",
        height: "100vh",
        overflowY: "auto",
        overflowX: "hidden",
        WebkitOverflowScrolling: "touch",
        background:
          "radial-gradient(circle at 15% 85%, #14b8a6 0%, #134e4a 35%, #052e16 100%)",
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
        <p style={{ margin: 0, color: "#5eead4", fontWeight: 600, letterSpacing: "0.08em" }}>
          ROUTE 4
        </p>
        <h1 style={{ fontSize: "clamp(2rem, 5vw, 4rem)", margin: "16px 0", lineHeight: 1.1 }}>
          Keep Navigation
          <br />
          Beautiful and Clear
        </h1>
        <p
          style={{
            maxWidth: "760px",
            color: "#99f6e4",
            fontSize: "1.1rem",
            lineHeight: 1.7,
            marginBottom: "28px",
          }}
        >
          This page adds another attractive variation while preserving the same route-to-route
          navigation pattern.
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
                background: "rgba(19, 78, 74, 0.5)",
                borderRadius: "18px",
                padding: "20px",
              }}
            >
              <h2 style={{ margin: "0 0 8px", fontSize: "1.2rem" }}>{card.title}</h2>
              <p style={{ margin: 0, color: "#ccfbf1", lineHeight: 1.6 }}>{card.text}</p>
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
                border: route === "/page4" ? "1px solid #2dd4bf" : "1px solid rgba(255,255,255,0.2)",
                color: route === "/page4" ? "#ccfbf1" : "#e2e8f0",
                background: route === "/page4" ? "rgba(20,184,166,0.24)" : "rgba(15,23,42,0.45)",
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
