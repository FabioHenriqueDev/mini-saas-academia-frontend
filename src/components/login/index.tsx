import { useState } from "react";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
} from "lucide-react";
import { requestLogin } from "../../services/login/login";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { requestMe } from "../../services/me/me";
import brandLogo from "../../assets/Gemini_Generated_Image.png";

export default function Login() {
  const ctx = useAuth()
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      setError("Preencha todos os campos para continuar.");
      return;
    }

    setIsLoading(true);

    try {
        console.log({
            email,
            password,
            rememberMe,
        });
      
        const data = await requestLogin({email, password});
        const dataUser = await requestMe(data.token);
        console.log(dataUser);
        
        ctx.signIn({
          token: data.token,
          user: { name: dataUser.name, personal: dataUser.personal, email: dataUser.email },
        })

       
        
        navigate("/dashboard");

    } catch {
      setError("Não foi possível realizar o login. Tente novamente.");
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

      <div className="relative z-10 w-full max-w-md">
        <div className="mb-8 text-center">
          <img
            className="mx-auto mb-5 h-28 w-[360px] max-w-full object-cover object-center"
            src={brandLogo}
            alt="Ironcore"
          />
          <p className="mt-2 text-sm font-medium text-white/60">
            Performance, disciplina e evolução.
          </p>
        </div>

        <div className="rounded-[1.4rem] bg-gradient-to-br from-white/20 via-white/5 to-orange-500/20 p-px shadow-[0_24px_100px_rgba(0,0,0,0.65)]">
          <section className="rounded-[1.35rem] border border-white/5 bg-[#090909]/95 p-6 backdrop-blur-2xl sm:p-8">
            <div className="mb-7">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-white/60">
                <span className="h-1.5 w-1.5 rounded-full bg-orange-500 shadow-[0_0_12px_rgba(249,115,22,0.8)]" />
                Acesso à plataforma
              </div>
              <h2 className="text-2xl font-medium tracking-tight text-white">
                Bem-vindo de volta
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-white/60">
                Entre na sua conta para continuar.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-white/80"
                >
                  E-mail ou matrícula
                </label>
                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40"
                  />
                  <input
                    id="email"
                    type="text"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Digite seu e-mail ou matrícula"
                    autoComplete="username"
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
                    placeholder="Digite sua senha"
                    autoComplete="current-password"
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

              <div className="flex items-center justify-between gap-3 text-sm">
                <label className="group inline-flex cursor-pointer select-none items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-sm font-medium tracking-tight text-white/60 transition-colors hover:border-orange-400/25 hover:bg-white/[0.06] hover:text-white/85">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="peer sr-only"
                  />
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-md border border-white/15 bg-white/[0.04] shadow-inner transition-all duration-200 group-hover:border-orange-400/50 peer-focus-visible:ring-2 peer-focus-visible:ring-orange-400/40 peer-checked:border-orange-400 peer-checked:bg-gradient-to-br peer-checked:from-orange-500 peer-checked:to-amber-500 peer-checked:shadow-[0_0_16px_rgba(249,115,22,0.35)]">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 12 12"
                      className="h-3 w-3 text-white opacity-0 transition-opacity group-has-[:checked]:opacity-100"
                    >
                      <path
                        d="m2.5 6 2.2 2.2 4.8-4.8"
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.7"
                      />
                    </svg>
                  </span>
                  <span>Lembrar de mim</span>
                </label>
                <a
                  href="#"
                  className="font-medium text-orange-300 transition-colors hover:text-amber-200"
                >
                  Esqueci minha senha
                </a>
              </div>

              {error && (
                <div className="rounded-xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-orange-600 to-amber-500 py-3 text-sm font-medium text-white shadow-[0_8px_30px_rgba(234,88,12,0.24)] transition-all duration-200 hover:from-orange-500 hover:to-amber-400 hover:shadow-[0_8px_36px_rgba(234,88,12,0.38)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isLoading ? (
                  <>
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Entrando...
                  </>
                ) : (
                  <>
                    Entrar na plataforma
                    <ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 border-t border-white/10 pt-5 text-center">
              <p className="text-sm text-white/60">
                Ainda não tem uma conta?{" "}
                <button
                  type="button"
                  onClick={() => navigate("/register")}
                  className="cursor-pointer font-medium text-orange-300 transition-colors hover:text-amber-200"
                >
                  Cadastre-se
                </button>
              </p>
              <p className="mt-2 text-xs text-white/40">
                Acesso exclusivo para alunos e profissionais.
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