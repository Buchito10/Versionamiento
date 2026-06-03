"use client";

import { useState } from "react";
import Link from "next/link";

const initialMembers = [
  { name: "Hugo",    role: "Responsable de repositorio", branch: "hugo",    progress: 100, color: "#0f766e" },
  { name: "Omar",    role: "Interfaz",                   branch: "omar",    progress: 75,  color: "#d97706" },
  { name: "Durazno", role: "Contenido",                  branch: "durazno", progress: 60,  color: "#7c3aed" },
  { name: "Miguel",  role: "Funcionalidad",              branch: "miguel",  progress: 40,  color: "#0ea5e9" },
];

export default function ProgresoPage() {
  const [members, setMembers] = useState(initialMembers);

  const increment = (branch: string) => {
    setMembers((prev) =>
      prev.map((m) =>
        m.branch === branch ? { ...m, progress: Math.min(100, m.progress + 10) } : m
      )
    );
  };

  return (
    <main>
      <div className="section">
        <Link
          href="/"
          style={{ color: "var(--primary)", fontWeight: 700, fontSize: "0.9rem" }}
        >
          ← Volver al inicio
        </Link>

        <div className="section__heading" style={{ marginTop: "24px" }}>
          <p className="eyebrow">Estado actual</p>
          <h2>Progreso del equipo</h2>
          <p style={{ margin: 0, color: "var(--muted)", lineHeight: 1.7 }}>
            Seguimiento en tiempo real del avance de cada integrante.
          </p>
        </div>

        <div style={{ display: "grid", gap: "20px" }}>
          {members.map((m) => (
            <div
              key={m.branch}
              style={{
                border: "1px solid var(--border)",
                borderRadius: "8px",
                padding: "20px 24px",
                background: "var(--surface)",
                boxShadow: "var(--shadow)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                <div>
                  <p style={{ margin: "0 0 2px", fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase", color: m.color }}>
                    {m.role}
                  </p>
                  <p style={{ margin: 0, fontWeight: 700, fontSize: "1.1rem" }}>{m.name}</p>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <span style={{ fontWeight: 800, fontSize: "1.3rem", color: m.color }}>{m.progress}%</span>
                  <button
                    onClick={() => increment(m.branch)}
                    style={{
                      border: `2px solid ${m.color}`,
                      borderRadius: "6px",
                      padding: "4px 12px",
                      background: "transparent",
                      color: m.color,
                      fontWeight: 700,
                      fontSize: "0.85rem",
                      cursor: "pointer",
                    }}
                  >
                    +10%
                  </button>
                </div>
              </div>

              <div style={{ height: "10px", borderRadius: "99px", background: "var(--surface-strong)", overflow: "hidden" }}>
                <div
                  style={{
                    height: "100%",
                    borderRadius: "99px",
                    background: m.color,
                    width: `${m.progress}%`,
                    transition: "width 0.5s ease",
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}