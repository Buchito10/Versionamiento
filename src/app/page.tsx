import { features } from "@/data/features";
import { teamMembers } from "@/data/team";

export default function Home() {
  return (
    <main>
      <section className="hero" aria-labelledby="page-title">
        <div className="hero__content">
          <p className="eyebrow">Next.js + GitHub Flow</p>
          <h1 id="page-title">Proyecto base para versionamiento en equipo</h1>
          <p className="hero__description">
            Una app web responsiva preparada para que cada integrante practique
            ramas, commits descriptivos y pull requests hacia development.
          </p>
          <div className="hero__actions" aria-label="Acciones principales">
            <a href="#equipo" className="button button--primary">
              Ver equipo
            </a>
            <a href="#flujo" className="button button--secondary">
              Ver flujo
            </a>
            <a href="/progreso" className="button button--secondary">
   Ver progreso
</a>
          </div>
        </div>
      </section>

      <section className="section" id="flujo" aria-labelledby="flow-title">
        <div className="section__heading">
          <p className="eyebrow">Buenas practicas</p>
          <h2 id="flow-title">Flujo de trabajo propuesto</h2>
        </div>

        <div className="feature-grid">
          {features.map((feature) => (
            <article className="feature-card" key={feature.title}>
              <span className="feature-card__number">{feature.step}</span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section section--muted" id="equipo" aria-labelledby="team-title">
        <div className="section__heading">
          <p className="eyebrow">Ramas individuales</p>
          <h2 id="team-title">Tablero del equipo</h2>
        </div>

        <div className="team-grid">
          {teamMembers.map((member) => (
            <article className="team-card" key={member.branch}>
              <div>
                <p className="team-card__role">{member.role}</p>
                <h3>{member.name}</h3>
              </div>
              <p>{member.task}</p>
              <code>git switch {member.branch}</code>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
