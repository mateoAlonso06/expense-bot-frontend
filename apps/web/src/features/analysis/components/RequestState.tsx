import { Button } from "@expense-bot/ui";

/** Loading, or the failure with a way to try again. */
export function RequestState({ failed, onRetry }: { failed: boolean; onRetry: () => void }) {
  if (!failed) {
    return (
      <p role="status" className="m-0 py-8 text-center text-body text-ink-muted">
        Cargando tus gastos…
      </p>
    );
  }
  return (
    <div role="alert" className="flex flex-col items-center gap-4 py-8 text-center">
      <p className="m-0 text-body text-ink-muted">No pudimos cargar tus gastos.</p>
      <Button onClick={onRetry}>Reintentar</Button>
    </div>
  );
}
