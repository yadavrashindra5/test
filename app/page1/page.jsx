import Link from "next/link";

const featureCards = [
  {
    title: "Fast Learning",
    text: "Understand modern frontend concepts with hands-on examples and clear explanations.",
  },
  {
    title: "Practical Projects",
    text: "Build polished UI sections that look production-ready and improve your portfolio.",
  },
  {
    title: "Confident Delivery",
    text: "Move from idea to implementation quickly with reusable layout and component patterns.",
  },
];

const routeLinks = ["/page1", "/page2", "/page3", "/page4", "/page5"];

const PageOne = () => {
  return (
    <main
      style={{
        minHeight: "100vh",
        height: "100vh",
        overflowY: "auto",
        overflowX: "hidden",
        WebkitOverflowScrolling: "touch",
        background:
          "radial-gradient(circle at 15% 20%, #2f4bff 0%, #121a33 35%, #060913 100%)",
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
        <p style={{ margin: 0, color: "#93c5fd", fontWeight: 600, letterSpacing: "0.08em" }}>
          ROUTE 1
        </p>
        <h1 style={{ fontSize: "clamp(2rem, 5vw, 4rem)", margin: "16px 0", lineHeight: 1.1 }}>
          Build Beautiful Pages
          <br />
          with Modern Next.js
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
          This full-page design gives you an attractive starting point for landing pages, product
          showcases, or personal projects. Customize colors and content to match your own brand.
        </p>

        <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", marginBottom: "34px" }}>
          <button
            style={{
              padding: "12px 22px",
              borderRadius: "999px",
              border: "none",
              background: "linear-gradient(90deg, #22d3ee, #3b82f6)",
              color: "#031124",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Get Started
          </button>
          <button
            style={{
              padding: "12px 22px",
              borderRadius: "999px",
              border: "1px solid rgba(255,255,255,0.35)",
              background: "transparent",
              color: "#e2e8f0",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            View Features
          </button>
        </div>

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
                background: "rgba(15, 23, 42, 0.55)",
                borderRadius: "18px",
                padding: "20px",
              }}
            >
              <h2 style={{ margin: "0 0 8px", fontSize: "1.2rem" }}>{card.title}</h2>
              <p style={{ margin: 0, color: "#bfdbfe", lineHeight: 1.6 }}>{card.text}</p>
            </article>
          ))}
        </div>

        <div
          style={{
            marginTop: "26px",
            display: "flex",
            flexWrap: "wrap",
            gap: "10px",
          }}
        >
          {routeLinks.map((route) => (
            <Link
              key={route}
              href={route}
              style={{
                padding: "10px 16px",
                borderRadius: "10px",
                textDecoration: "none",
                border: route === "/page1" ? "1px solid #60a5fa" : "1px solid rgba(255,255,255,0.2)",
                color: route === "/page1" ? "#bfdbfe" : "#e2e8f0",
                background: route === "/page1" ? "rgba(59,130,246,0.2)" : "rgba(15,23,42,0.45)",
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
};

export default PageOne;