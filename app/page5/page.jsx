import Link from "next/link";

const featureCards = [
  {
    title: "Polished Visuals",
    text: "Create a premium first impression with layered gradients and spacing.",
  },
  {
    title: "Route Showcase",
    text: "Present multiple pages in a cohesive flow that feels intentional.",
  },
  {
    title: "Easy Expansion",
    text: "Add new route pages later with the same style and navigation setup.",
  },
];

const routeLinks = ["/page1", "/page2", "/page3", "/page4", "/page5"];

export default function PageFive() {
  return (
    <main
      style={{
        minHeight: "100vh",
        height: "100vh",
        overflowY: "auto",
        overflowX: "hidden",
        WebkitOverflowScrolling: "touch",
        background:
          "radial-gradient(circle at 75% 80%, #ec4899 0%, #831843 35%, #111827 100%)",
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
        <p style={{ margin: 0, color: "#f9a8d4", fontWeight: 600, letterSpacing: "0.08em" }}>
          ROUTE 5
        </p>
        <h1 style={{ fontSize: "clamp(2rem, 5vw, 4rem)", margin: "16px 0", lineHeight: 1.1 }}>
          Complete Your
          <br />
          Five-Route Experience
        </h1>
        <p
          style={{
            maxWidth: "760px",
            color: "#fbcfe8",
            fontSize: "1.1rem",
            lineHeight: 1.7,
            marginBottom: "28px",
          }}
        >
          You now have five attractive full-page routes that users can navigate through with clear
          buttons on each page.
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
                background: "rgba(131, 24, 67, 0.48)",
                borderRadius: "18px",
                padding: "20px",
              }}
            >
              <h2 style={{ margin: "0 0 8px", fontSize: "1.2rem" }}>{card.title}</h2>
              <p style={{ margin: 0, color: "#fce7f3", lineHeight: 1.6 }}>{card.text}</p>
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
                border: route === "/page5" ? "1px solid #f472b6" : "1px solid rgba(255,255,255,0.2)",
                color: route === "/page5" ? "#fce7f3" : "#e2e8f0",
                background: route === "/page5" ? "rgba(236,72,153,0.24)" : "rgba(15,23,42,0.45)",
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
