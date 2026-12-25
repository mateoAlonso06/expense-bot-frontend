"use client";

import { useState } from "react";
import Link from "next/link";
import { Button, cn } from "@expense-bot/ui";
import { telegramBot } from "@/features/telegram-link/telegram";
import { changePassword, getAccount, signOut, updateProfile } from "@/lib/auth/session";

const PATH = "/ajustes";

const SECTIONS = [
  { id: "cuenta", label: "Cuenta" },
  { id: "telegram", label: "Telegram" },
  { id: "pronto", label: "Próximamente" },
];

const UPCOMING = [
  "Ver si tu Telegram está vinculado y desvincularlo desde acá.",
  "Avisos cuando te acercás a un límite.",
  "Descargar tus gastos en CSV.",
  "Eliminar tu cuenta y tus datos.",
];

const card = "scroll-mt-4 flex flex-col gap-4 rounded-lg p-5 min-[820px]:p-7";
const heading = "m-0 font-display text-body font-bold min-[820px]:text-body-l";
const row = "flex flex-wrap items-center gap-x-4 gap-y-2 py-4";

/** Account, Telegram and what comes next, from design/screens/dashboard/Ajustes.dc.html. */
export function SettingsView() {
  // RequireSession renders this only in the browser, with a session.
  const { name, email } = getAccount();
  const [failure, setFailure] = useState<string>();

  function handleEditProfile() {
    setFailure(undefined);
    updateProfile(PATH).catch(() => setFailure("No pudimos abrir la edición de tus datos. Probá de nuevo."));
  }

  function handleChangePassword() {
    setFailure(undefined);
    changePassword(PATH).catch(() => setFailure("No pudimos abrir el cambio de contraseña. Probá de nuevo."));
  }

  function handleSignOut() {
    setFailure(undefined);
    signOut().catch(() => setFailure("No pudimos cerrar tu sesión. Probá de nuevo."));
  }

  return (
    <div className="mx-auto flex w-full max-w-300 flex-col gap-6 px-4 py-6 min-[820px]:px-6 min-[820px]:pt-8 min-[820px]:pb-14">
      <div className="flex flex-col gap-1.5">
        <p className="m-0 text-eyebrow text-brand uppercase">Ajustes</p>
        <h1 className="m-0 font-display text-display-m">Tu cuenta</h1>
      </div>

      <div className="flex flex-col gap-7 min-[820px]:flex-row min-[820px]:items-start">
        <nav aria-label="Secciones de ajustes" className="hidden w-55 shrink-0 flex-col gap-1 min-[820px]:flex">
          {SECTIONS.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="flex min-h-11 items-center rounded-pill px-4 text-label text-ink-muted no-underline hover:bg-brand-tint hover:text-brand-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              {section.label}
            </a>
          ))}
        </nav>

        <main className="flex min-w-0 flex-1 flex-col gap-5">
          <section id="cuenta" className={cn(card, "border border-border bg-surface-000")}>
            <h2 className={heading}>Cuenta</h2>

            <div className="flex flex-wrap items-center gap-4">
              <div
                aria-hidden="true"
                className="flex size-14 shrink-0 items-center justify-center rounded-pill bg-brand-tint font-display text-body-l font-extrabold text-brand-strong"
              >
                {name.charAt(0).toUpperCase()}
              </div>
              <div className="flex min-w-0 flex-[1_1_200px] flex-col gap-0.5">
                <span className="text-body font-semibold wrap-break-word">{name}</span>
                <span className="text-label font-normal wrap-break-word text-ink-subtle">{email}</span>
              </div>
              <Button variant="secondary" onClick={handleEditProfile}>
                Editar datos
              </Button>
            </div>

            <div className="flex flex-col divide-y divide-border border-t border-border">
              <div className={row}>
                <div className="flex flex-[1_1_260px] flex-col gap-0.5">
                  <span className="text-chat font-semibold">Contraseña</span>
                  <span className="text-label font-normal text-ink-subtle">
                    La cambiás en la pantalla de inicio de sesión.
                  </span>
                </div>
                <Button variant="secondary" onClick={handleChangePassword}>
                  Cambiar contraseña
                </Button>
              </div>
              <div className={row}>
                <div className="flex flex-[1_1_260px] flex-col gap-0.5">
                  <span className="text-chat font-semibold">Cerrar sesión</span>
                  <span className="text-label font-normal text-ink-subtle">Salís del panel en este dispositivo.</span>
                </div>
                <Button variant="secondary" onClick={handleSignOut}>
                  Cerrar sesión
                </Button>
              </div>
            </div>

            {failure && (
              <p role="alert" className="m-0 text-label font-normal text-danger">
                {failure}
              </p>
            )}
          </section>

          <section id="telegram" className={cn(card, "bg-surface-inverse text-ink-inverse")}>
            <h2 className={heading}>Telegram</h2>
            <p className="m-0 text-chat text-ink-inverse-muted">
              Vinculá tu Telegram para anotar gastos mandándole un mensaje a{" "}
              <strong className="text-ink-inverse">{telegramBot?.handle ?? "resiAI"}</strong>. Si ya lo hiciste, no hace
              falta repetirlo.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/telegram"
                className="inline-flex min-h-11 items-center rounded-pill bg-mint px-5 text-label text-ink no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint"
              >
                Generar código
              </Link>
              <span className="text-label font-normal text-ink-inverse-muted">
                El código vence en pocos minutos y sirve una sola vez.
              </span>
            </div>
          </section>

          <section id="pronto" className={cn(card, "border border-dashed border-border-strong")}>
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className={heading}>Próximamente</h2>
              <span className="rounded-pill bg-cat-other-bg px-2.5 py-1 text-caption text-cat-other-fg">En camino</span>
            </div>
            <ul className="m-0 flex list-disc flex-col gap-2.5 pl-4 text-chat text-ink-muted marker:text-border-strong">
              {UPCOMING.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </main>
      </div>
    </div>
  );
}
