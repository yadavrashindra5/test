import Link from "next/link";

const featureCards = [
  {
    title: "Creative Colors",
    text: "Use modern gradients to make your routes look premium and engaging.",
  },
  {
    title: "Strong Headlines",
    text: "Guide user attention with bold typography and clean visual hierarchy.",
  },
  {
    title: "Simple Flow",
    text: "Give users direct links so they can explore all important sections.",
  },
];

const routeLinks = ["/page1", "/page2", "/page3", "/page4", "/page5"];

export default function PageThree() {
  return (
    <main
      style={{
        minHeight: "100vh",
        height: "100vh",
        overflowY: "auto",
        overflowX: "hidden",
        WebkitOverflowScrolling: "touch",
        background:
          "radial-gradient(circle at 80% 15%, #f97316 0%, #7c2d12 35%, #0f172a 100%)",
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
        <p style={{ margin: 0, color: "#fdba74", fontWeight: 600, letterSpacing: "0.08em" }}>
          ROUTE 3
        </p>
        <h1 style={{ fontSize: "clamp(2rem, 5vw, 4rem)", margin: "16px 0", lineHeight: 1.1 }}>
          Make Every Route
          <br />
          Feel Alive and Useful
        </h1>
        <p
          style={{
            maxWidth: "760px",
            color: "#fed7aa",
            fontSize: "1.1rem",
            lineHeight: 1.7,
            marginBottom: "28px",
          }}
        >
          A third styled page gives your app a rich multi-route experience while keeping structure
          and navigation consistent.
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
                background: "rgba(124, 45, 18, 0.45)",
                borderRadius: "18px",
                padding: "20px",
              }}
            >
              <h2 style={{ margin: "0 0 8px", fontSize: "1.2rem" }}>{card.title}</h2>
              <p style={{ margin: 0, color: "#ffedd5", lineHeight: 1.6 }}>{card.text}</p>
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
                border: route === "/page3" ? "1px solid #fb923c" : "1px solid rgba(255,255,255,0.2)",
                color: route === "/page3" ? "#ffedd5" : "#e2e8f0",
                background: route === "/page3" ? "rgba(249,115,22,0.25)" : "rgba(15,23,42,0.45)",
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
