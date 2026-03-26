import Calculator from "@/components/Calculator";

export default function Home() {
  return (
    <main>
      {/* HERO */}
      <section style={{
        minHeight: "100vh", display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center", textAlign: "center",
        padding: "2rem", background: "linear-gradient(135deg, #09090b 0%, #0f172a 50%, #09090b 100%)",
        position: "relative", overflow: "hidden"
      }}>
        {/* Grid pattern */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
          backgroundSize: "60px 60px", opacity: 0.15
        }} />

        <div style={{ position: "relative", zIndex: 1, maxWidth: "800px" }}>
          <div style={{
            display: "inline-block", background: "rgba(239,68,68,0.15)", border: "1px solid rgba(239,68,68,0.4)",
            borderRadius: "100px", padding: "0.4rem 1.2rem", marginBottom: "2rem",
            color: "#ef4444", fontFamily: "DM Mono, monospace", fontSize: "0.8rem", letterSpacing: "0.1em"
          }}>
            ROI скидок = −40% · ROI рекламы = +20%
          </div>

          <h1 style={{
            fontFamily: "Syne, sans-serif", fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
            fontWeight: 800, lineHeight: 1.1, marginBottom: "1.5rem",
            background: "linear-gradient(135deg, #fafafa 0%, #a1a1aa 100%)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
          }}>
            Вы знаете, сколько стоит<br />ваша следующая скидка?
          </h1>

          <p style={{ color: "#a1a1aa", fontSize: "1.25rem", lineHeight: 1.7, marginBottom: "2.5rem", maxWidth: "600px", margin: "0 auto 2.5rem" }}>
            Скидка 20% при марже 40% требует роста продаж на <span style={{ color: "#ef4444", fontWeight: 700 }}>100%</span>.
            Реклама на тот же бюджет окупается при <span style={{ color: "#10b981", fontWeight: 700 }}>+25%</span>.
            Посчитайте за 30 секунд — бесплатно.
          </p>

          <a href="#calculator" style={{
            display: "inline-block", background: "#3b82f6", color: "white",
            padding: "1rem 2.5rem", borderRadius: "12px", textDecoration: "none",
            fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1.1rem",
            transition: "transform 0.2s, box-shadow 0.2s",
            boxShadow: "0 0 30px rgba(59,130,246,0.4)"
          }}>
            Начать расчёт →
          </a>
        </div>

        <div style={{ position: "absolute", bottom: "2rem", left: "50%", transform: "translateX(-50%)" }}>
          <div style={{ color: "#3f3f46", fontSize: "1.5rem", animation: "bounce 2s infinite" }}>↓</div>
        </div>
      </section>

      {/* CALCULATOR */}
      <section id="calculator" style={{ padding: "4rem 1rem", maxWidth: "1400px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 800, marginBottom: "1rem" }}>
            Калькулятор упущенной прибыли
          </h2>
          <p style={{ color: "#a1a1aa", fontSize: "1.1rem" }}>
            Измените любой параметр — результат обновится мгновенно
          </p>
        </div>
        <Calculator />
      </section>

      {/* FOOTER */}
      <footer style={{
        borderTop: "1px solid #27272a", padding: "3rem 2rem", textAlign: "center",
        color: "#52525b", fontSize: "0.85rem", lineHeight: 1.8
      }}>
        <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, color: "#3b82f6", marginBottom: "0.5rem", fontSize: "1.1rem" }}>
          MarginGuard
        </div>
        <div>Калькулятор упущенной прибыли · Создан на основе кейс-исследования</div>
        <div>«Скидки или реклама: победит сильнейший»</div>
        <div style={{ marginTop: "0.5rem" }}>
          МАОУ Лицей № 49 · Романова Анастасия К. · РУДН «Бухучёт вокруг нас» 2026
        </div>
        <div style={{ marginTop: "0.5rem", fontFamily: "DM Mono, monospace", fontSize: "0.75rem", color: "#3f3f46" }}>
          Методология: CVP-анализ · Релевантный подход · Приростный анализ · Бегишева Н.А. (2025)
        </div>
      </footer>
    </main>
  );
}
