import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowRight,
  Check,
  Dumbbell,
  IdCard,
  Layers3,
  Repeat2,
} from "lucide-react";
import "./criar-exercicio.css";
import { requestCreateExercise } from "../../services/createExercise/createExercise";
import { useAuth } from "../../contexts/AuthContext";

function formatCpf(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 11);

  return digits
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
}

function isValidCpf(value: string) {
  const cpf = value.replace(/\D/g, "");

  if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) return false;

  const calculateDigit = (length: number) => {
    let total = 0;
    for (let index = 0; index < length; index += 1) {
      total += Number(cpf[index]) * (length + 1 - index);
    }

    const remainder = (total * 10) % 11;
    return remainder === 10 ? 0 : remainder;
  };

  return (
    calculateDigit(9) === Number(cpf[9]) &&
    calculateDigit(10) === Number(cpf[10])
  );
}

export default function CriarExercicio() {
  const ctx = useAuth()
  const [cpf, setCpf] = useState("");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [series, setSeries] = useState("");
  const [repetitions, setRepetitions] = useState("");
  const [notice, setNotice] = useState("");
  const [cpfError, setCpfError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCreated, setIsCreated] = useState(false);

  useEffect(() => {
    if (!isCreated) return;

    const timeout = window.setTimeout(() => setIsCreated(false), 2600);
    return () => window.clearTimeout(timeout);
  }, [isCreated]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!isValidCpf(cpf)) {
      setCpfError("Informe um CPF válido.");
      setNotice("");
      return;
    }

    setCpfError("");

    if (!ctx.token) {
      setNotice("Sessão inválida. Faça login novamente.");
      return;
    }

    const seriesNumber = Number(series);
    const repetitionsNumber = Number(repetitions);

    if (!Number.isInteger(seriesNumber) || seriesNumber < 1) {
      setNotice("Informe uma quantidade válida de séries.");
      return;
    }

    if (!Number.isInteger(repetitionsNumber) || repetitionsNumber < 1) {
      setNotice("Informe uma quantidade válida de repetições.");
      return;
    }

    try {
      setIsSubmitting(true);
      setIsCreated(false);
      await requestCreateExercise(
        {
          cpf_user: cpf.replace(/\D/g, ""),
          exercise_name: name.trim(),
          description: description.trim(),
          series: seriesNumber,
          repetitions: repetitionsNumber,
        },
        ctx.token,
      );

      setNotice("Exercício criado com sucesso.");
      setIsCreated(true);
    } catch (error) {
      setNotice(
        error instanceof Error
          ? error.message
          : "Não foi possível criar o exercício.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  function clearNotice() {
    if (notice) setNotice("");
    if (isCreated) setIsCreated(false);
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
                <label htmlFor="exercise-cpf">CPF do usuário</label>
                <div
                  className={`exercise-editor__cpf-wrap${cpfError ? " has-error" : ""}`}
                >
                  <IdCard aria-hidden="true" />
                  <input
                    id="exercise-cpf"
                    name="cpf"
                    type="text"
                    inputMode="numeric"
                    placeholder="000.000.000-00"
                    value={cpf}
                    onChange={(event) => {
                      setCpf(formatCpf(event.target.value));
                      setCpfError("");
                    }}
                    autoComplete="off"
                    maxLength={14}
                    aria-invalid={Boolean(cpfError)}
                    aria-describedby={
                      cpfError ? "exercise-cpf-error" : undefined
                    }
                    required
                  />
                  <span>CPF</span>
                </div>
                {cpfError && (
                  <p
                    className="exercise-editor__field-error"
                    id="exercise-cpf-error"
                    role="alert"
                  >
                    {cpfError}
                  </p>
                )}
              </div>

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
              {notice && (
                <p
                  className={`exercise-editor__feedback${isCreated ? " is-success" : ""}`}
                  role="status"
                  aria-live="polite"
                >
                  <Check aria-hidden="true" />
                  {notice}
                </p>
              )}

              <button
                className={`exercise-editor__submit${isCreated ? " is-created" : ""}`}
                type="submit"
                disabled={isSubmitting}
              >
                <span>
                  {isSubmitting
                    ? "Salvando..."
                    : isCreated
                      ? "Exercício criado"
                      : "Salvar exercício"}
                </span>
                {isSubmitting ? (
                  <span className="exercise-editor__submit-loader" aria-hidden="true" />
                ) : (
                  <ArrowRight aria-hidden="true" />
                )}
              </button>
            </form>
          </section>

          <aside
            className={`exercise-editor__preview${isCreated ? " is-created" : ""}`}
            aria-live="polite"
          >
            <div className="exercise-editor__preview-top">
              <span className="exercise-editor__section-kicker">
                PRÉVIA DA FICHA
              </span>
              <span className="exercise-editor__preview-index">01</span>
            </div>

            {isCreated && (
              <div className="exercise-editor__created-badge" role="status">
                <Check aria-hidden="true" />
                EXERCÍCIO CRIADO
              </div>
            )}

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
