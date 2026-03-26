"use client";
import { useState } from "react";
import { calculate, fmt, fmtInt, CalcInputs } from "@/lib/calculations";

const DEFAULT: CalcInputs = {
  price: 1000,
  variableCost: 600,
  baseVolume: 5000,
  discountPercent: 10,
  adBudget: 500000,
  expectedDiscountVolumeIncrease: 20,
  expectedAdVolumeIncrease: 30,
};

function Slider({ label, value, min, max, step = 1, onChange, hint }: {
  label: string; value: number; min: number; max: number; step?: number;
  onChange: (v: number) => void; hint?: string;
}) {
  return (
    <div style={{ marginBottom: "1.2rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.4rem" }}>
        <label style={{ color: "#a1a1aa", fontSize: "0.85rem", fontFamily: "DM Sans, sans-serif" }}>{label}</label>
        <span style={{ color: "#fafafa", fontFamily: "DM Mono, monospace", fontSize: "0.95rem", fontWeight: 500 }}>
          {value}{label.includes("%") ? "%" : ""}
        </span>
      </div>
      <input type="range" min={min} max={max} step={step} value={value}
        onChange={e => onChange(Number(e.target.value))}
        style={{ width: "100%", accentColor: "#3b82f6", cursor: "pointer" }}
      />
      {hint && <div style={{ color: "#52525b", fontSize: "0.75rem", marginTop: "0.2rem" }}>{hint}</div>}
    </div>
  );
}

function NumInput({ label, value, onChange, prefix, suffix }: {
  label: string; value: number; onChange: (v: number) => void; prefix?: string; suffix?: string;
}) {
  return (
    <div style={{ marginBottom: "1.2rem" }}>
      <label style={{ display: "block", color: "#a1a1aa", fontSize: "0.85rem", marginBottom: "0.4rem", fontFamily: "DM Sans, sans-serif" }}>
        {label}
      </label>
      <div style={{ display: "flex", alignItems: "center", background: "#27272a", border: "1px solid #3f3f46", borderRadius: "8px", padding: "0 0.75rem" }}>
        {prefix && <span style={{ color: "#52525b", fontFamily: "DM Mono, monospace" }}>{prefix}</span>}
        <input type="number" value={value}
          onChange={e => onChange(Number(e.target.value))}
          style={{
            background: "transparent", border: "none", outline: "none", color: "#fafafa",
            fontFamily: "DM Mono, monospace", fontSize: "1rem", padding: "0.6rem 0.5rem",
            width: "100%", appearance: "textfield"
          }}
        />
        {suffix && <span style={{ color: "#52525b", fontFamily: "DM Mono, monospace" }}>{suffix}</span>}
      </div>
    </div>
  );
}

export default function Calculator() {
  const [inp, setInp] = useState<CalcInputs>(DEFAULT);
  const r = calculate(inp);
  const set = (k: keyof CalcInputs) => (v: number) => setInp(prev => ({ ...prev, [k]: v }));

  const cmOk = r.cm > 0;
  const discountKillsMargin = inp.discountPercent >= r.cmPercent;

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem", maxWidth: "1200px", margin: "0 auto" }}>
      {/* ── LEFT: Inputs ── */}
      <div style={{ background: "#18181b", border: "1px solid #27272a", borderRadius: "16px", padding: "2rem" }}>
        <h3 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1.1rem", marginBottom: "1.5rem", color: "#fafafa" }}>
          Параметры бизнеса
        </h3>

        <NumInput label="Цена продажи" value={inp.price} onChange={set("price")} suffix=" руб." />
        <NumInput label="Себестоимость (переменные затраты)" value={inp.variableCost} onChange={set("variableCost")} suffix=" руб." />

        {cmOk ? (
          <div style={{ background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.3)", borderRadius: "8px", padding: "0.6rem 1rem", marginBottom: "1.2rem", fontFamily: "DM Mono, monospace", fontSize: "0.9rem", color: "#10b981" }}>
            Ваша маржа: {fmt(r.cmPercent)}% · {fmtInt(r.cm)} руб./ед.
          </div>
        ) : (
          <div style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", borderRadius: "8px", padding: "0.6rem 1rem", marginBottom: "1.2rem", fontFamily: "DM Mono, monospace", fontSize: "0.9rem", color: "#ef4444" }}>
            ⚠️ Себестоимость выше цены — убыток на каждой продаже
          </div>
        )}

        <NumInput label="Объём продаж (ед./мес.)" value={inp.baseVolume} onChange={set("baseVolume")} />
        <NumInput label="Маркетинговый бюджет" value={inp.adBudget} onChange={set("adBudget")} suffix=" руб." />

        <div style={{ borderTop: "1px solid #27272a", paddingTop: "1.5rem", marginTop: "0.5rem" }}>
          <h3 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1rem", marginBottom: "1rem", color: "#a1a1aa" }}>
            Сценарий А — Скидка
          </h3>
          <Slider label="Размер скидки, %" value={inp.discountPercent} min={1} max={50} onChange={set("discountPercent")}
            hint={discountKillsMargin ? "⚠️ Скидка съедает всю вашу прибыль!" : undefined} />
          <Slider label="Ожидаемый рост продаж от скидки, %" value={inp.expectedDiscountVolumeIncrease} min={0} max={200} onChange={set("expectedDiscountVolumeIncrease")} />

          <h3 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1rem", margin: "1rem 0", color: "#a1a1aa" }}>
            Сценарий Б — Реклама
          </h3>
          <Slider label="Ожидаемый рост продаж от рекламы, %" value={inp.expectedAdVolumeIncrease} min={0} max={200} onChange={set("expectedAdVolumeIncrease")} />
        </div>
      </div>

      {/* ── RIGHT: Results ── */}
      <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>

        {/* Скидки */}
        <div style={{ background: "#18181b", border: "1px solid rgba(239,68,68,0.3)", borderRadius: "16px", padding: "1.75rem", flex: 1 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.2rem" }}>
            <h3 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, color: "#fafafa", fontSize: "1.05rem" }}>🏷️ Вариант А — Скидка {inp.discountPercent}%</h3>
            <span style={{ fontFamily: "DM Mono, monospace", fontWeight: 700, fontSize: "1.5rem", color: r.discountROI >= 0 ? "#10b981" : "#ef4444" }}>
              ROI {r.discountROI >= 0 ? "+" : ""}{fmt(r.discountROI)}%
            </span>
          </div>
          {[
            ["Новая цена", `${fmtInt(r.newPriceAfterDiscount)} руб.`],
            ["Маржа после скидки", `${fmtInt(r.newCMAfterDiscount)} руб. (${fmt(r.newCMPercentAfterDiscount)}%)`],
            ["Прирост CM от новых продаж", `+${fmtInt(r.gainFromNewSalesDiscount)} руб.`],
            ["Потери на базовом объёме", `−${fmtInt(r.lossOnBaseVolume)} руб.`],
            ["Итого ΔCM", `${r.deltaCMDiscount >= 0 ? "+" : ""}${fmtInt(r.deltaCMDiscount)} руб.`],
          ].map(([k, v]) => (
            <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "0.4rem 0", borderBottom: "1px solid #27272a" }}>
              <span style={{ color: "#71717a", fontSize: "0.88rem", fontFamily: "DM Sans, sans-serif" }}>{k}</span>
              <span style={{ fontFamily: "DM Mono, monospace", fontSize: "0.9rem", color: String(v).startsWith("−") ? "#ef4444" : "#fafafa" }}>{v}</span>
            </div>
          ))}
          <div style={{ marginTop: "1rem", background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)", borderRadius: "8px", padding: "0.75rem 1rem", fontFamily: "DM Sans, sans-serif", fontSize: "0.85rem", color: "#fca5a5" }}>
            ⚠️ Чтобы скидка окупилась — нужен рост продаж <strong>+{fmt(r.breakevenVolumeIncreasePercent)}%</strong>
          </div>
        </div>

        {/* Реклама */}
        <div style={{ background: "#18181b", border: "1px solid rgba(16,185,129,0.3)", borderRadius: "16px", padding: "1.75rem", flex: 1 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.2rem" }}>
            <h3 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, color: "#fafafa", fontSize: "1.05rem" }}>📢 Вариант Б — Реклама</h3>
            <span style={{ fontFamily: "DM Mono, monospace", fontWeight: 700, fontSize: "1.5rem", color: r.adROI >= 0 ? "#10b981" : "#ef4444" }}>
              ROI {r.adROI >= 0 ? "+" : ""}{fmt(r.adROI)}%
            </span>
          </div>
          {[
            ["Маржа на единицу (без изменений)", `${fmtInt(r.cm)} руб. (${fmt(r.cmPercent)}%)`],
            ["Нужно новых клиентов для окупаемости", `${fmtInt(r.adBreakevenUnits)} ед. (+${fmt(r.adBreakevenPercent)}%)`],
            ["Прирост CM от рекламы", `+${fmtInt(r.deltaCMAd)} руб.`],
            ["Бюджет рекламы", `${fmtInt(inp.adBudget)} руб.`],
            ["Итого эффект", `${r.deltaCMAd - inp.adBudget >= 0 ? "+" : ""}${fmtInt(r.deltaCMAd - inp.adBudget)} руб.`],
          ].map(([k, v]) => (
            <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "0.4rem 0", borderBottom: "1px solid #27272a" }}>
              <span style={{ color: "#71717a", fontSize: "0.88rem", fontFamily: "DM Sans, sans-serif" }}>{k}</span>
              <span style={{ fontFamily: "DM Mono, monospace", fontSize: "0.9rem", color: "#fafafa" }}>{v}</span>
            </div>
          ))}
          <div style={{ marginTop: "1rem", background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.2)", borderRadius: "8px", padding: "0.75rem 1rem", fontFamily: "DM Sans, sans-serif", fontSize: "0.85rem", color: "#6ee7b7" }}>
            ✅ Реклама окупается при приросте всего <strong>+{fmt(r.adBreakevenPercent)}%</strong>
          </div>
        </div>

        {/* Разница */}
        <div style={{ background: "linear-gradient(135deg, #1d1d20 0%, #18181b 100%)", border: "1px solid #3f3f46", borderRadius: "16px", padding: "1.5rem", textAlign: "center" }}>
          <div style={{ color: "#71717a", fontFamily: "DM Sans, sans-serif", fontSize: "0.85rem", marginBottom: "0.5rem" }}>Разница в ROI</div>
          <div style={{ fontFamily: "DM Mono, monospace", fontWeight: 700, fontSize: "2.2rem", color: r.roiDifference > 0 ? "#10b981" : "#ef4444" }}>
            {r.roiDifference > 0 ? "+" : ""}{fmt(r.roiDifference)} п.п.
          </div>
          <div style={{ color: "#52525b", fontFamily: "DM Sans, sans-serif", fontSize: "0.8rem", marginTop: "0.3rem" }}>
            {r.roiDifference > 0 ? "в пользу рекламы" : "в пользу скидок"}
          </div>
        </div>

      </div>
    </div>
  );
}
