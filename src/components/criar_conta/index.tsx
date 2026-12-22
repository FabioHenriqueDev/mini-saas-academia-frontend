import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Dumbbell,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  FileText,
} from "lucide-react";
import { requestRegister } from "../../services/criar_conta/criar-conta";

export default function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [cpf, setCpf] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !cpf.trim() || !password.trim()) {
      setError("Preencha todos os campos para continuar.");
      return;
    }

    if (password.length < 5){
      setError("A senha tem que ter no mínimo 5 caracteres.");
      return
    }

    setError("");
    setIsLoading(true);

    try {
      console.log({ name, email, cpf, password });
      const userCreated =  await requestRegister({ name, email, password, cpf })
      if (!userCreated.success) {
        setError("Não foi possível criar o usuário verifique se os campos estão preenchidos corretamente para continuar.");
        return;
      }
      
      navigate("/login");

    } catch {
      setError("Não foi possível criar sua conta. Tente novamente.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-[#050505] px-4 py-10 text-white">
      <style>{`
        @keyframes lumina-beam-fall {
          0% { transform: translateY(-100%); opacity: 0; }
          5% { opacity: 0.5; }
          50% { opacity: 1; }
          95% { opacity: 0.5; }
          100% { transform: translateY(120vh); opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .lumina-beam { animation: none !important; opacity: 0.28; transform: none; }
        }
      `}</style>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-70"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 50% 38%, rgba(124, 45, 18, 0.18), transparent 58%), linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
          backgroundSize: "auto, 64px 64px, 64px 64px",
          maskImage: "linear-gradient(to bottom, black, transparent 90%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-600/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-60"
      >
        <div className="mx-auto flex h-full max-w-7xl px-8">
          {[0, 1, 2, 3, 4].map((beam, index) => (
            <div
              key={beam}
              className="relative h-full flex-1 border-l border-white/[0.04]"
            >
              {index !== 2 && (
                <span
                  className={
                    index % 2 === 0
                      ? "lumina-beam absolute top-0 h-64 w-px bg-gradient-to-b from-transparent via-orange-500/60 to-transparent"
                      : "lumina-beam absolute top-0 h-80 w-px bg-gradient-to-b from-transparent via-orange-500/80 to-transparent"
                  }
                  style={{
                    left: "-1px",
                    animation: `lumina-beam-fall ${index % 2 === 0 ? "6s" : "8s"} linear infinite`,
                    animationDelay: `${index * 1.2}s`,
                  }}
                />
              )}
            </div>
          ))}
          <div className="h-full border-r border-white/[0.04]" />
        </div>
      </div>

      <div className="relative z-10 w-full max-w-lg">
        <div className="mb-7 text-center">
          <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-tr from-orange-500 to-amber-500 text-white shadow-[0_0_36px_rgba(249,115,22,0.28)] ring-1 ring-white/30">
            <Dumbbell size={26} strokeWidth={2} />
          </div>
          <h1 className="text-3xl font-medium tracking-tighter text-white">
            IRON<span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-300">CORE</span>
          </h1>
          <p className="mt-2 text-sm font-medium text-white/60">
            Performance, disciplina e evolução.
          </p>
        </div>

        <div className="rounded-[1.4rem] bg-gradient-to-br from-white/20 via-white/5 to-orange-500/20 p-px shadow-[0_24px_100px_rgba(0,0,0,0.65)]">
          <section className="rounded-[1.35rem] border border-white/5 bg-[#090909]/95 p-6 backdrop-blur-2xl sm:p-8">
            <div className="mb-6">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-white/60">
                <span className="h-1.5 w-1.5 rounded-full bg-orange-500 shadow-[0_0_12px_rgba(249,115,22,0.8)]" />
                Comece por aqui
              </div>
              <h2 className="text-2xl font-medium tracking-tight text-white">
                Crie sua conta
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-white/60">
                Preencha seus dados para começar.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-white/80"
                >
                  Nome completo
                </label>
                <div className="relative">
                  <User
                    size={18}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40"
                  />
                  <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Digite seu nome completo"
                    autoComplete="name"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-3 pl-11 pr-4 text-sm text-white outline-none transition-all placeholder:text-white/30 focus:border-orange-400/60 focus:bg-white/[0.06] focus:ring-2 focus:ring-orange-500/15"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-white/80"
                >
                  E-mail
                </label>
                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40"
                  />
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Digite seu e-mail"
                    autoComplete="email"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-3 pl-11 pr-4 text-sm text-white outline-none transition-all placeholder:text-white/30 focus:border-orange-400/60 focus:bg-white/[0.06] focus:ring-2 focus:ring-orange-500/15"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="cpf"
                  className="mb-2 block text-sm font-medium text-white/80"
                >
                  CPF
                </label>
                <div className="relative">
                  <FileText
                    size={18}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40"
                  />
                  <input
                    id="cpf"
                    type="text"
                    value={cpf}
                    onChange={(e) => setCpf(e.target.value)}
                    placeholder="000.000.000-00"
                    autoComplete="off"
                    maxLength={14}
                    className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-3 pl-11 pr-4 text-sm text-white outline-none transition-all placeholder:text-white/30 focus:border-orange-400/60 focus:bg-white/[0.06] focus:ring-2 focus:ring-orange-500/15"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-medium text-white/80"
                >
                  Senha
                </label>
                <div className="relative">
                  <Lock
                    size={18}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40"
                  />
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Crie uma senha"
                    autoComplete="new-password"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-3 pl-11 pr-12 text-sm text-white outline-none transition-all placeholder:text-white/30 focus:border-orange-400/60 focus:bg-white/[0.06] focus:ring-2 focus:ring-orange-500/15"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/40 transition-colors hover:text-orange-300"
                    aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="rounded-xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="group relative mt-1 flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-orange-600 to-amber-500 py-3 text-sm font-medium text-white shadow-[0_8px_30px_rgba(234,88,12,0.24)] transition-all duration-200 hover:from-orange-500 hover:to-amber-400 hover:shadow-[0_8px_36px_rgba(234,88,12,0.38)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isLoading ? (
                  <>
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Criando conta...
                  </>
                ) : (
                  <>
                    Criar minha conta
                    <ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 border-t border-white/10 pt-5 text-center">
              <p className="text-sm text-white/60">
                Já possui uma conta?{" "}
                <button
                  type="button"
                  onClick={() => navigate("/login")}
                  className="cursor-pointer font-medium text-orange-300 transition-colors hover:text-amber-200"
                >
                  Entrar
                </button>
              </p>
            </div>
          </section>
        </div>

        <p className="mt-6 text-center text-xs text-white/30">
          © {new Date().getFullYear()} IronCore Fitness. Todos os direitos reservados.
        </p>
      </div>
    </main>
  );
}