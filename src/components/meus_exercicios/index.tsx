import { useCallback, useEffect, useState } from "react";
import {
  CalendarDays,
  CircleAlert,
  Dumbbell,
  Layers3,
  RefreshCw,
  Repeat2,
  Sparkles,
} from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import {
  requestGetExercises,
  type Exercise,
} from "../../services/buscar_exercicios/get-exercise";
import "./meus-exercicios.css";

function formatBrazilianDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Data indisponível";

  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

export default function MyExercisesPage() {
  const { token } = useAuth();
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const loadExercises = useCallback(async () => {
    if (!token) {
      setError("Sua sessão expirou. Entre novamente para continuar.");
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const result = await requestGetExercises(token);
      setExercises(Array.isArray(result) ? result : []);
    } catch (requestError) {
      setExercises([]);
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Não foi possível carregar seus exercícios.",
      );
    } finally {
      setIsLoading(false);
    }
  }, [token]);

  useEffect(() => {
    void loadExercises();
  }, [loadExercises]);

  return (
    <main className="my-exercises-page">
      <div className="my-exercises-page__content">
        <header className="my-exercises-page__header">
          <span className="my-exercises-page__eyebrow">
            <Sparkles aria-hidden="true" />
            ÁREA DO ALUNO
          </span>
          <span className="my-exercises-page__brand-note">IRONCORE / TREINOS</span>
        </header>

        <section className="my-exercises-page__hero">
          <div>
            <span className="my-exercises-page__kicker">SEUS TREINOS</span>
            <h1>Meus exercícios</h1>
            <p>Acompanhe suas séries, repetições e orientações em um só lugar.</p>
          </div>
          <div className="my-exercises-page__hero-icon" aria-hidden="true">
            <Dumbbell />
          </div>
        </section>

        <section className="my-exercises-page__collection" aria-live="polite">
          <div className="my-exercises-page__collection-heading">
            <div>
              <span className="my-exercises-page__section-kicker">FICHA ATUAL</span>
              <h2>Exercícios disponíveis</h2>
            </div>
            {!isLoading && !error && (
              <span className="my-exercises-page__count">
                {exercises.length} {exercises.length === 1 ? "exercício" : "exercícios"}
              </span>
            )}
          </div>

          {isLoading ? (
            <div className="my-exercises-page__grid" aria-label="Carregando exercícios">
              {[1, 2, 3].map((item) => (
                <div className="my-exercises-page__skeleton" key={item}>
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="my-exercises-page__status-card my-exercises-page__status-card--error" role="alert">
              <span className="my-exercises-page__status-icon" aria-hidden="true">
                <CircleAlert />
              </span>
              <h2>Não foi possível carregar</h2>
              <p>{error}</p>
              <button type="button" onClick={() => void loadExercises()}>
                <RefreshCw aria-hidden="true" />
                Tentar novamente
              </button>
            </div>
          ) : exercises.length === 0 ? (
            <div className="my-exercises-page__status-card" role="status">
              <span className="my-exercises-page__status-icon" aria-hidden="true">
                <Dumbbell />
              </span>
              <h2>Nenhum exercício encontrado</h2>
              <p>Seu personal ainda não adicionou exercícios à sua ficha.</p>
            </div>
          ) : (
            <div className="my-exercises-page__grid">
              {exercises.map((exercise, index) => (
                <article className="my-exercises-page__card" key={exercise.id}>
                  <div className="my-exercises-page__card-top">
                    <span className="my-exercises-page__card-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="my-exercises-page__card-status">ATIVO</span>
                  </div>

                  <span className="my-exercises-page__card-icon" aria-hidden="true">
                    <Dumbbell />
                  </span>
                  <h3>{exercise.exercise_name}</h3>
                  <p className="my-exercises-page__description">{exercise.description}</p>

                  <div className="my-exercises-page__stats">
                    <div>
                      <Layers3 aria-hidden="true" />
                      <span>SÉRIES</span>
                      <strong>{exercise.series}</strong>
                    </div>
                    <div>
                      <Repeat2 aria-hidden="true" />
                      <span>REPETIÇÕES</span>
                      <strong>{exercise.repetitions}</strong>
                    </div>
                  </div>

                  <div className="my-exercises-page__card-footer">
                    <CalendarDays aria-hidden="true" />
                    <span>Atualizado em {formatBrazilianDate(exercise.updatedAt)}</span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
