import { Activity, Dumbbell, UsersRound } from "lucide-react";
import "./homepage.css";
import { useAuth } from "../../contexts/AuthContext";

const overviewCards = [
  {
    label: "Alunos cadastrados",
    value: "128",
    note: "Visão demonstrativa",
    icon: UsersRound,
  },
  {
    label: "Exercícios na biblioteca",
    value: "42",
    note: "Visão demonstrativa",
    icon: Dumbbell,
  },
  {
    label: "Treinos esta semana",
    value: "36",
    note: "Visão demonstrativa",
    icon: Activity,
  },
];

export default function HomePage() {
  const ctx = useAuth()
  
  return (
    <main className="ironcore-home">
      <div className="ironcore-home__backdrop" aria-hidden="true">
        <div className="ironcore-home__grid" />
        <span className="ironcore-home__beam ironcore-home__beam--one" />
        <span className="ironcore-home__beam ironcore-home__beam--two" />
        <span className="ironcore-home__beam ironcore-home__beam--three" />
        <span className="ironcore-home__beam ironcore-home__beam--four" />
      </div>

      <div className="ironcore-home__content">
        <header className="ironcore-home__header">
          <div className="ironcore-home__eyebrow">
            <span className="ironcore-home__status-dot" />
            Painel de controle
          </div>
          <span className="ironcore-home__header-note">IRONCORE / INÍCIO</span>
        </header>

        <section className="ironcore-home__welcome" aria-labelledby="welcome-title">
          <div className="ironcore-home__welcome-copy">
            <span className="ironcore-home__welcome-label">
              SEU ESPAÇO DE GESTÃO
            </span>
            <h1 id="welcome-title">
              Bem-vindo de volta,
              <br />
              <span>{ ctx.user?.name }</span>
            </h1>
            <p>
              Seu próximo grande resultado começa com organização. Acompanhe
              seus alunos e exercícios em um só lugar.
            </p>
          </div>
          <div className="ironcore-home__welcome-mark" aria-hidden="true">
            <Dumbbell />
            <span />
          </div>
          <div className="ironcore-home__welcome-index" aria-hidden="true">
            IC <span>01</span>
          </div>
        </section>

        <section
          className="ironcore-home__overview"
          aria-labelledby="overview-title"
        >
          <div className="ironcore-home__section-heading">
            <div>
              <span className="ironcore-home__section-kicker">VISÃO GERAL</span>
              <h2 id="overview-title">Seu painel</h2>
            </div>
            <span className="ironcore-home__demo-tag">DADOS DE DEMONSTRAÇÃO</span>
          </div>

          <div className="ironcore-home__stats">
            {overviewCards.map(({ label, value, note, icon: Icon }, index) => (
              <article className="ironcore-home__stat-card" key={label}>
                <div className="ironcore-home__stat-top">
                  <span className="ironcore-home__stat-icon">
                    <Icon aria-hidden="true" />
                  </span>
                  <span className="ironcore-home__stat-index">
                    0{index + 1}
                  </span>
                </div>
                <p className="ironcore-home__stat-label">{label}</p>
                <p className="ironcore-home__stat-value">{value}</p>
                <p className="ironcore-home__stat-note">{note}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="ironcore-home__footnote">
          <span className="ironcore-home__footnote-line" />
          <p>
            Uma base forte começa com um bom planejamento.
            <span> Vamos construir isso juntos.</span>
          </p>
        </section>
      </div>
    </main>
  );
}
