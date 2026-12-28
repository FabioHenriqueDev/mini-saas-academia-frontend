import { NavLink } from "react-router-dom";
import {
  Bot,
  Dumbbell,
  LayoutDashboard,
  LogOut,
  Search,
  Settings,
  UserRound,
  UserRoundSearch,
  type LucideIcon,
} from "lucide-react";
import "./sidebar.css";
import { useAuth } from "../../contexts/AuthContext";
import { useEffect, useRef, useState } from "react";
import AccountSettingsModal from "../account/AccountSettingsModal";
import { useNavigate } from "react-router-dom";
import brandLogo from "../../assets/Gemini_Generated_Image.png";

const personalNavigationItems: {
  label: string;
  to: string;
  icon: LucideIcon;
  end?: boolean;
}[] = [
  { label: "Dashboard", to: "/dashboard", icon: LayoutDashboard, end: true },
  { label: "Buscar aluno", to: "/alunos", icon: UserRoundSearch },
  { label: "Criar exercício", to: "/exercicios/criar", icon: Dumbbell },
  { label: "Buscar exercício", to: "/exercicios", icon: Search, end: true },
];

const memberNavigationItems: {
  label: string;
  to: string;
  icon: LucideIcon;
  end?: boolean;
}[] = [
  { label: "Meus exercícios", to: "/meus-exercicios", icon: Dumbbell, end: true },
  { label: "IA nutricionista", to: "/nutricionista", icon: Bot, end: true },
];

export default function Sidebar() {
  const ctx = useAuth();
  const navigate = useNavigate();
  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);
  const [isAccountModalOpen, setIsAccountModalOpen] = useState(false);
  const accountMenuRef = useRef<HTMLDivElement>(null);
  const avatarButtonRef = useRef<HTMLButtonElement>(null);
  const navigationItems = ctx.user?.personal
    ? personalNavigationItems
    : memberNavigationItems;

  useEffect(() => {
    if (!isAccountMenuOpen) return;

    function handlePointerDown(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !accountMenuRef.current?.contains(event.target)
      ) {
        setIsAccountMenuOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsAccountMenuOpen(false);
        avatarButtonRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isAccountMenuOpen]);

  function handleSignOut() {
    setIsAccountMenuOpen(false);
    ctx.signOut();
    navigate("/login", { replace: true });
  }

  function handleEditProfile() {
    setIsAccountMenuOpen(false);
    setIsAccountModalOpen(true);
  }
  
  return (
    <>
      <aside className="lumina-sidebar" aria-label="Navegação principal">
        <div className="lumina-sidebar__atmosphere" aria-hidden="true">
          <div className="lumina-sidebar__grid" />
          <span className="lumina-sidebar__beam lumina-sidebar__beam--one" />
          <span className="lumina-sidebar__beam lumina-sidebar__beam--two" />
          <span className="lumina-sidebar__beam lumina-sidebar__beam--three" />
          <span className="lumina-sidebar__beam lumina-sidebar__beam--four" />
        </div>

        <div className="lumina-sidebar__content">
          <NavLink
            to={ctx.user?.personal ? "/dashboard" : "/meus-exercicios"}
            className="lumina-sidebar__brand"
            aria-label={
              ctx.user?.personal
                ? "Ironcore, ir para o dashboard"
                : "Ironcore, ir para meus exercícios"
            }
          >
            <img
              className="lumina-sidebar__brand-mark"
              src={brandLogo}
              alt=""
            />
          </NavLink>

          <div className="lumina-sidebar__section-label">Menu principal</div>

          <nav
            className={`lumina-sidebar__nav${ctx.user?.personal ? "" : " lumina-sidebar__nav--member"}`}
          >
            {navigationItems.map(({ label, to, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `lumina-sidebar__link${isActive ? " is-active" : ""}`
                }
              >
                <Icon className="lumina-sidebar__icon" aria-hidden="true" />
                <span>{label}</span>
                <span className="lumina-sidebar__active-dot" aria-hidden="true" />
              </NavLink>
            ))}
          </nav>

          <div className="lumina-sidebar__footer">
            <div className="lumina-sidebar__profile-actions" ref={accountMenuRef}>
              <button
                ref={avatarButtonRef}
                type="button"
                className="lumina-sidebar__avatar"
                aria-label="Abrir opções do perfil"
                aria-haspopup="menu"
                aria-expanded={isAccountMenuOpen}
                aria-controls="account-actions-menu"
                onClick={() => setIsAccountMenuOpen((isOpen) => !isOpen)}
              >
                <UserRound aria-hidden="true" />
              </button>
              {isAccountMenuOpen && (
                <div
                  className="lumina-sidebar__profile-menu"
                  id="account-actions-menu"
                  role="menu"
                  aria-label="Opções da conta"
                >
                  <button
                    type="button"
                    className="lumina-sidebar__profile-menu-item"
                    role="menuitem"
                    onClick={handleEditProfile}
                  >
                    <Settings aria-hidden="true" />
                    <span>Editar perfil</span>
                  </button>
                  <button
                    type="button"
                    className="lumina-sidebar__profile-menu-item lumina-sidebar__profile-menu-item--signout"
                    role="menuitem"
                    onClick={handleSignOut}
                  >
                    <LogOut aria-hidden="true" />
                    <span>Sair da conta</span>
                  </button>
                </div>
              )}
            </div>
            <div className="lumina-sidebar__account">
              <span className="lumina-sidebar__account-name">{ctx.user?.name}</span>
              <span className="lumina-sidebar__account-email">
                {ctx.user?.email}
              </span>
            </div>
            <span
              className="lumina-sidebar__status-dot"
              role="img"
              aria-label="Conta conectada"
            />
          </div>
        </div>
      </aside>
      {isAccountModalOpen && (
        <AccountSettingsModal
          name={ctx.user?.name ?? ""}
          email={ctx.user?.email ?? ""}
          onClose={() => setIsAccountModalOpen(false)}
        />
      )}
    </>
  );
}
