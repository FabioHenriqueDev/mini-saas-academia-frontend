import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  Check,
  Dumbbell,
  Layers3,
  Repeat2,
  Sparkles,
} from "lucide-react";
import "./criar-exercicio.css";

export default function CriarExercicio() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [series, setSeries] = useState("");
  const [repetitions, setRepetitions] = useState("");
  const [notice, setNotice] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(
      "Dados validados. O salvamento será conectado ao backend posteriormente.",
    );
  }

  function clearNotice() {
    if (notice) setNotice("");
  }

  return (
    <main className="ironcore-home exercise-editor">
      <div className="ironcore-home__backdrop" aria-hidden="true">
        <div className="ironcore-home__grid" />
        <span className="ironcore-home__beam ironcore-home__beam--one" />
        <span className="ironcore-home__beam ironcore-home__beam--two" />
        <span className="ironcore-home__beam ironcore-home__beam--three" />
        <span className="ironcore-home__beam ironcore-home__beam--four" />
      </div>

      <div className="ironcore-home__content exercise-editor__content">
        <header className="exercise-editor__header">
          <div>
            <span className="exercise-editor__eyebrow">
              <span className="exercise-editor__status-dot" />
              ÁREA DO PERSONAL
            </span>
            <h1>Crie um novo exercício</h1>
            <p>
              Monte uma orientação clara para ajudar seus alunos a evoluírem
              treino após treino.
            </p>
          </div>
          <span className="exercise-editor__header-note">
            IRONCORE / EXERCÍCIOS
          </span>
        </header>

        <div className="exercise-editor__layout">
          <section className="exercise-editor__panel">
            <div className="exercise-editor__panel-heading">
              <span className="exercise-editor__panel-icon" aria-hidden="true">
                <Dumbbell />
              </span>
              <div>
                <span className="exercise-editor__section-kicker">
                  NOVO CADASTRO
                </span>
                <h2>Detalhes do exercício</h2>
                <p>Preencha as informações para montar a ficha.</p>
              </div>
            </div>

            <form
              className="exercise-editor__form"
              onSubmit={handleSubmit}
              onChange={clearNotice}
            >
              <div className="exercise-editor__field">
                <label htmlFor="exercise-name">Nome do exercício</label>
                <input
                  id="exercise-name"
                  name="name"
                  type="text"
                  placeholder="Ex.: Agachamento livre"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  autoComplete="off"
                  maxLength={100}
                  required
                />
              </div>

              <div className="exercise-editor__field">
                <label htmlFor="exercise-description">Descrição</label>
                <textarea
                  id="exercise-description"
                  name="description"
                  placeholder="Descreva a execução, postura ou cuidados importantes..."
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  rows={4}
                  maxLength={500}
                  required
                />
                <span className="exercise-editor__character-count">
                  {description.length}/500
                </span>
              </div>

              <div className="exercise-editor__number-fields">
                <div className="exercise-editor__field">
                  <label htmlFor="exercise-series">Séries</label>
                  <div className="exercise-editor__number-wrap">
                    <Layers3 aria-hidden="true" />
                    <input
                      id="exercise-series"
                      name="series"
                      type="number"
                      inputMode="numeric"
                      min="1"
                      max="99"
                      placeholder="Ex.: 3"
                      value={series}
                      onChange={(event) => setSeries(event.target.value)}
                      required
                    />
                    <span>séries</span>
                  </div>
                </div>
                <div className="exercise-editor__field">
                  <label htmlFor="exercise-repetitions">Repetições</label>
                  <div className="exercise-editor__number-wrap">
                    <Repeat2 aria-hidden="true" />
                    <input
                      id="exercise-repetitions"
                      name="repetitions"
                      type="number"
                      inputMode="numeric"
                      min="1"
                      max="999"
                      placeholder="Ex.: 12"
                      value={repetitions}
                      onChange={(event) => setRepetitions(event.target.value)}
                      required
                    />
                    <span>reps</span>
                  </div>
                </div>
              </div>

              <p className="exercise-editor__integration-note">
                <Sparkles aria-hidden="true" />
                A integração para salvar o exercício será conectada ao backend.
              </p>

              {notice && (
                <p
                  className="exercise-editor__feedback"
                  role="status"
                  aria-live="polite"
                >
                  <Check aria-hidden="true" />
                  {notice}
                </p>
              )}

              <button className="exercise-editor__submit" type="submit">
                <span>Salvar exercício</span>
                <ArrowRight aria-hidden="true" />
              </button>
            </form>
          </section>

          <aside className="exercise-editor__preview">
            <div className="exercise-editor__preview-top">
              <span className="exercise-editor__section-kicker">
                PRÉVIA DA FICHA
              </span>
              <span className="exercise-editor__preview-index">01</span>
            </div>

            <div className="exercise-editor__preview-mark" aria-hidden="true">
              <Dumbbell />
              <span />
            </div>

            <span className="exercise-editor__preview-label">
              EXERCÍCIO PERSONALIZADO
            </span>
            <h2>{name.trim() || "Seu exercício"}</h2>
            <p className="exercise-editor__preview-description">
              {description.trim() || "A descrição adicionada aparecerá aqui."}
            </p>

            <div className="exercise-editor__preview-stats">
              <div>
                <span>SÉRIES</span>
                <strong>{series || "—"}</strong>
              </div>
              <span className="exercise-editor__preview-separator" />
              <div>
                <span>REPETIÇÕES</span>
                <strong>{repetitions || "—"}</strong>
              </div>
            </div>

            <div className="exercise-editor__preview-rule">
              <span />
            </div>
            <span className="exercise-editor__preview-footnote">
              PRÉVIA ATUALIZADA EM TEMPO REAL
            </span>
          </aside>
        </div>

        <footer className="exercise-editor__footnote">
          <span />
          <p>
            Um bom treino começa com instruções bem definidas.
            <strong> Revise os detalhes antes de salvar.</strong>
          </p>
        </footer>
      </div>
    </main>
  );
}
