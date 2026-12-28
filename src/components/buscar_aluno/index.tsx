import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  BadgeCheck,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  CircleAlert,
  FileSearch,
  IdCard,
  LockKeyhole,
  LoaderCircle,
  Mail,
  Search,
  ShieldCheck,
  UserRoundSearch,
} from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import type { UserResponse } from "../../services/me/me";
import { requestStudentByCpf } from "../../services/buscar_aluno/buscar-aluno";
import "./buscar-aluno.css";

function formatCpf(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 11);

  return digits
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
}

function formatBrazilianDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Data indisponível";

  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date);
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

export default function BuscarAluno() {
  const { token } = useAuth();
  const [cpf, setCpf] = useState("");
  const [error, setError] = useState("");
  const [searchError, setSearchError] = useState("");
  const [student, setStudent] = useState<UserResponse | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [errorKey, setErrorKey] = useState(0);

  function handleCpfChange(value: string) {
    setCpf(formatCpf(value));
    setError("");
    setSearchError("");
    setStudent(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!isValidCpf(cpf)) {
      setError("Confira os números digitados e informe um CPF válido.");
      setErrorKey((key) => key + 1);
      return;
    }

    setError("");
    setSearchError("");
    setStudent(null);

    if (!token) {
      setSearchError("Sua sessão expirou. Entre novamente para continuar.");
      setErrorKey((key) => key + 1);
      return;
    }

    setIsSearching(true);
    try {
      const result = await requestStudentByCpf(
        cpf.replace(/\D/g, ""),
        token,
      );
      setStudent(result);
    } catch (requestError) {
      setSearchError(
        requestError instanceof Error
          ? requestError.message
          : "Não foi possível buscar o aluno. Tente novamente.",
      );
      setErrorKey((key) => key + 1);
    } finally {
      setIsSearching(false);
    }
  }

  const hasResult = student !== null;
  const hasSearchError = searchError.length > 0;

  return (
    <main className="ironcore-home student-search">
      <div className="ironcore-home__backdrop" aria-hidden="true">
        <div className="ironcore-home__grid" />
        <span className="ironcore-home__beam ironcore-home__beam--one" />
        <span className="ironcore-home__beam ironcore-home__beam--two" />
        <span className="ironcore-home__beam ironcore-home__beam--three" />
        <span className="ironcore-home__beam ironcore-home__beam--four" />
      </div>

      <div className="ironcore-home__content student-search__content">
        <header className="student-search__header">
          <div>
            <span className="student-search__eyebrow">
              <span className="student-search__status-dot" />
              ÁREA DO PERSONAL
            </span>
            <h1>Encontre seu próximo aluno</h1>
            <p>
              Pesquise pelo CPF para localizar o cadastro do aluno na plataforma.
            </p>
          </div>
          <span className="student-search__header-note">IRONCORE / ALUNOS</span>
        </header>

        <div className="student-search__layout">
          <section className="student-search__panel">
            <div className="student-search__panel-heading">
              <span className="student-search__panel-icon" aria-hidden="true">
                <UserRoundSearch />
              </span>
              <div>
                <span className="student-search__section-kicker">
                  BUSCA DE ALUNO
                </span>
                <h2>Localizar cadastro</h2>
                <p>Digite o CPF vinculado à conta do aluno.</p>
              </div>
            </div>

            <form className="student-search__form" onSubmit={handleSubmit} noValidate>
              <label htmlFor="student-cpf">CPF do aluno</label>
              <div
                className={`student-search__input-wrap${error ? " has-error" : ""}`}
                key={errorKey}
              >
                <IdCard aria-hidden="true" />
                <input
                  id="student-cpf"
                  name="cpf"
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  placeholder="000.000.000-00"
                  value={cpf}
                  onChange={(event) => handleCpfChange(event.target.value)}
                  disabled={isSearching}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? "student-cpf-error" : "student-cpf-help"}
                  maxLength={14}
                />
                <span className="student-search__input-tag">CPF</span>
              </div>
              {error ? (
                <div className="student-search__error-card" id="student-cpf-error" role="alert">
                  <CircleAlert aria-hidden="true" />
                  <p>{error}</p>
                </div>
              ) : (
                <p className="student-search__helper" id="student-cpf-help">
                  <LockKeyhole aria-hidden="true" />
                  Seus dados são usados apenas para localizar o cadastro.
                </p>
              )}

              <button
                className="student-search__submit"
                type="submit"
                disabled={isSearching}
              >
                {isSearching ? (
                  <>
                    <LoaderCircle className="student-search__spinner" aria-hidden="true" />
                    <span>Buscando aluno...</span>
                  </>
                ) : (
                  <>
                    <Search aria-hidden="true" />
                    <span>Buscar aluno</span>
                    <ArrowRight className="student-search__submit-arrow" aria-hidden="true" />
                  </>
                )}
              </button>
            </form>

            <div className="student-search__privacy">
              <ShieldCheck aria-hidden="true" />
              <span>Busca protegida</span>
              <span className="student-search__privacy-divider" />
              <span>Consulta por CPF</span>
            </div>
          </section>

          <aside
            className={`student-search__result${hasResult ? " is-ready" : ""}${hasSearchError ? " has-error" : ""}`}
            aria-live="polite"
            key={hasSearchError ? `error-${errorKey}` : "idle"}
          >
            <div className="student-search__result-top">
              <span className="student-search__section-kicker">RESULTADO</span>
              <span className="student-search__result-index">01</span>
            </div>
            {student ? (
              <div className="student-search__student">
                <div className="student-search__student-heading">
                  <span className="student-search__result-icon" aria-hidden="true">
                    <Check />
                  </span>
                  <span className="student-search__student-status">
                    <BadgeCheck aria-hidden="true" />
                    ALUNO ENCONTRADO
                  </span>
                </div>
                <h2>{student.name}</h2>
                <dl className="student-search__student-details">
                  <div>
                    <dt><Mail aria-hidden="true" /> E-mail</dt>
                    <dd>{student.email}</dd>
                  </div>
                  <div>
                    <dt><IdCard aria-hidden="true" /> CPF</dt>
                    <dd>{formatCpf(student.cpf)}</dd>
                  </div>
                  <div>
                    <dt><BriefcaseBusiness aria-hidden="true" /> Perfil</dt>
                    <dd>{student.personal ? "Personal trainer" : "Aluno"}</dd>
                  </div>
                  <div>
                    <dt><CalendarDays aria-hidden="true" /> Criado em</dt>
                    <dd>{formatBrazilianDate(student.createdAt)}</dd>
                  </div>
                </dl>
                <span className="student-search__result-footnote">
                  CADASTRO LOCALIZADO
                </span>
              </div>
            ) : (
              <>
                <div className="student-search__result-icon" aria-hidden="true">
                  {hasSearchError ? <CircleAlert /> : <FileSearch />}
                </div>
                <h2>
                  {hasSearchError
                    ? "Não foi possível concluir"
                    : isSearching
                      ? "Consultando cadastro"
                      : "Aguardando busca"}
                </h2>
                <p>
                  {hasSearchError
                    ? searchError
                    : isSearching
                      ? "Estamos verificando o CPF informado."
                      : "Após informar um CPF válido, os dados do aluno aparecerão aqui."}
                </p>
                {hasSearchError && (
                  <button
                    className="student-search__retry"
                    type="button"
                    onClick={() => {
                      setSearchError("");
                      document.getElementById("student-cpf")?.focus();
                    }}
                  >
                    <ArrowRight aria-hidden="true" />
                    Corrigir e tentar novamente
                  </button>
                )}
                <div className="student-search__result-rule">
                  <span />
                </div>
                <span className="student-search__result-footnote">
                  {hasSearchError ? "BUSCA NÃO CONCLUÍDA" : "NENHUM ALUNO CONSULTADO"}
                </span>
              </>
            )}
          </aside>
        </div>

        <footer className="student-search__footnote">
          <span className="student-search__footnote-line" />
          <p>
            Encontre seus alunos com segurança.
            <span> Informe somente o CPF associado à conta.</span>
          </p>
        </footer>
      </div>
    </main>
  );
}
