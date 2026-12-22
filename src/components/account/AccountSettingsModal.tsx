import { useEffect, useState, type FormEvent } from "react";
import { X } from "lucide-react";
import "./account-settings-modal.css";

type AccountSettingsModalProps = {
  name: string;
  email: string;
  onClose: () => void;
};

export default function AccountSettingsModal({
  name,
  email,
  onClose,
}: AccountSettingsModalProps) {
  const [editedName, setEditedName] = useState(name);
  const [editedEmail, setEditedEmail] = useState(email);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <div
      className="account-settings-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="account-settings-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="account-settings-title"
        aria-describedby="account-settings-description"
      >
        <header className="account-settings-modal__header">
          <div>
            <span className="account-settings-modal__eyebrow">SUA CONTA</span>
            <h2 id="account-settings-title">Dados da conta</h2>
          </div>
          <button
            type="button"
            className="account-settings-modal__close"
            aria-label="Fechar configurações da conta"
            onClick={onClose}
          >
            <X aria-hidden="true" />
          </button>
        </header>

        <p
          className="account-settings-modal__description"
          id="account-settings-description"
        >
          Atualize o nome de usuário e o e-mail associados à sua conta.
        </p>

        <form className="account-settings-modal__form" onSubmit={handleSubmit}>
          <label htmlFor="account-name">Nome de usuário</label>
          <input
            id="account-name"
            name="name"
            type="text"
            autoComplete="name"
            value={editedName}
            onChange={(event) => setEditedName(event.target.value)}
            required
          />

          <label htmlFor="account-email">E-mail</label>
          <input
            id="account-email"
            name="email"
            type="email"
            autoComplete="email"
            value={editedEmail}
            onChange={(event) => setEditedEmail(event.target.value)}
            required
          />

          <p className="account-settings-modal__notice" role="status">
            Altere as informações da sua conta
          </p>

          <div className="account-settings-modal__actions">
            <button
              type="button"
              className="account-settings-modal__cancel"
              onClick={onClose}
            >
              Fechar
            </button>
            <button
              type="submit"
              className="account-settings-modal__save"
              disabled
              title="A integração com o backend ainda não foi configurada"
            >
              Salvar alterações
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
