import { Keyboard } from "lucide-react";
import { useMemo, useState } from "react";

type DeliveryPayload = {
  address: string;
};

type DeliveryLocationProps = {
  onSubmit?: (payload: DeliveryPayload) => void;
  className?: string;
  initialAddress?: string;
};

export function DeliveryLocation({ onSubmit, className = "", initialAddress = "" }: DeliveryLocationProps) {
  const [address, setAddress] = useState(initialAddress);
  const [message, setMessage] = useState("");

  const hasAddress = useMemo(() => address.trim().length > 0, [address]);

  const handleSubmit = () => {
    const trimmedAddress = address.trim();
    if (!trimmedAddress) return;

    onSubmit?.({ address: trimmedAddress });
    setMessage("Adresse enregistrée ✔");
  };

  return (
    <section className={`w-full rounded-[28px] border hairline bg-background p-4 shadow-sm sm:p-6 ${className}`}>
      <div className="space-y-5">
        <div>
          <p className="micro-label">Mon Panier</p>
          <h2 className="mt-2 font-serif text-[clamp(24px,4vw,36px)] leading-tight text-balance">Lieu de livraison</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground sm:text-[15px]">Saisissez votre adresse de livraison</p>
        </div>

        <div className="grid gap-3">
          <label className="block min-w-0">
            <span className="mb-2 flex items-center gap-2 text-sm font-medium text-foreground">
              <Keyboard className="h-4 w-4 text-muted-foreground" aria-hidden />
              Adresse de livraison
            </span>
            <input
              value={address}
              onChange={(event) => {
                setAddress(event.target.value);
                setMessage("");
              }}
              type="text"
              inputMode="text"
              placeholder="Saisissez votre rue, immeuble, quartier ou repère"
              className="h-12 w-full rounded-2xl border hairline bg-surface px-4 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20 sm:h-14 sm:text-base"
            />
          </label>
        </div>

        {message ? (
          <p className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 dark:border-emerald-900/50 dark:bg-emerald-950/30 dark:text-emerald-200">
            {message}
          </p>
        ) : null}

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-5 text-muted-foreground">En continuant, vous confirmez votre adresse de livraison.</p>

          <button
            type="button"
            onClick={handleSubmit}
            disabled={!hasAddress}
            className="inline-flex h-12 items-center justify-center rounded-2xl border border-foreground/10 bg-foreground px-5 text-sm font-semibold text-background shadow-sm transition-all hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-40 sm:min-w-[180px]"
          >
            Enregistrer l’adresse
          </button>
        </div>

        {hasAddress ? (
          <div className="rounded-2xl border hairline bg-background p-4 text-sm leading-6 text-foreground">
            <p className="font-medium">Adresse sélectionnée</p>
            <p className="mt-1 text-muted-foreground">{address.trim()}</p>
          </div>
        ) : null}
      </div>
    </section>
  );
}