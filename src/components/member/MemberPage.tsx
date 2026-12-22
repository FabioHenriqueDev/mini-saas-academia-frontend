import { Sparkles, type LucideIcon } from "lucide-react";
import "./member.css";

type MemberPageProps = {
  title: string;
  description: string;
  icon: LucideIcon;
  eyebrow: string;
  emptyTitle: string;
  emptyDescription: string;
};

export default function MemberPage({
  title,
  description,
  icon: Icon,
  eyebrow,
  emptyTitle,
  emptyDescription,
}: MemberPageProps) {
  return (
    <main className="member-page">
      <div className="member-page__content">
        <header className="member-page__header">
          <span className="member-page__eyebrow">
            <Sparkles aria-hidden="true" />
            {eyebrow}
          </span>
          <span className="member-page__brand-note">IRONCORE / MEMBRO</span>
        </header>

        <section className="member-page__welcome">
          <div className="member-page__welcome-copy">
            <span className="member-page__kicker">SEU ESPAÇO</span>
            <h1>{title}</h1>
            <p>{description}</p>
          </div>
          <div className="member-page__hero-icon" aria-hidden="true">
            <Icon />
          </div>
        </section>

        <section className="member-page__empty-state" aria-live="polite">
          <span className="member-page__empty-icon" aria-hidden="true">
            <Icon />
          </span>
          <h2>{emptyTitle}</h2>
          <p>{emptyDescription}</p>
          <span className="member-page__coming-soon">CONTEÚDO EM BREVE</span>
        </section>
      </div>
    </main>
  );
}
