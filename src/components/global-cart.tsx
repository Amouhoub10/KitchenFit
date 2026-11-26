import { ShoppingBag, Trash2 } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useCart } from "@/components/cart-provider";
import { DeliveryLocation } from "./delivery-location";

export function GlobalCart() {
  const {
    items,
    itemCount,
    customerName,
    orderInstructions,
    deliveryAddress,
    isOpen,
    removeItem,
    resetCart,
    setCustomerName,
    setOrderInstructions,
    setDeliveryAddress,
    setIsOpen,
    updateQuantity,
  } = useCart();

  const trimmedName = customerName.trim();
  const isNameValid = trimmedName.length > 0;
  const canSendOrder = items.length > 0 && isNameValid;

  const totalOrderPrice = items.reduce((sum, item) => sum + (item.price || 0) * item.quantity, 0);
  const hasDeliveryAddress = deliveryAddress.trim().length > 0;
  const deliveryLine = hasDeliveryAddress ? deliveryAddress.trim() : "Aucune";

  const orderDetails = items
    .map((item, index) => {
      const details = item.details.map((detail) => `- ${detail}`).join("\n");
      const priceStr = item.price ? ` (${item.price * item.quantity} DH)` : "";
      return `${index + 1}. ${item.title} x${item.quantity}${priceStr}${item.subtitle ? `\n${item.subtitle}` : ""}\n${details}`;
    })
    .join("\n\n");

  const message = `
Nouvelle commande

Nom : ${trimmedName}
Instructions : ${orderInstructions.trim() || "Aucune"}

Détails de la commande :
${orderDetails}

Total de la commande : ${totalOrderPrice} DH

Adresse de livraison : ${deliveryLine}

Merci.
`;

  const whatsappHref = `https://wa.me/212785230880?text=${encodeURIComponent(message)}`;

  const handleFinalizeOrder = () => {
    if (!canSendOrder) {
      return;
    }

    const opened = window.open(whatsappHref, "_blank", "noopener,noreferrer");

    if (opened) {
      window.setTimeout(() => {
        resetCart();
      }, 0);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="fixed bottom-24 right-4 z-40 flex items-center gap-3 rounded-full border border-primary/25 bg-primary/85 px-4 py-3 text-primary-foreground/95 shadow-[0_20px_50px_-18px_rgba(0,0,0,0.38)] backdrop-blur-md transition-transform hover:-translate-y-1 hover:bg-primary sm:bottom-6 sm:right-6"
      >
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/12">
          <ShoppingBag className="h-5 w-5" />
        </span>
        <span className="text-left">
          <span className="block font-medium leading-none">Mon panier</span>
          <span className="mt-1 block text-xs text-primary-foreground/78">
            {itemCount === 0 ? "Aucun article" : `${itemCount} article${itemCount > 1 ? "s" : ""}`}
          </span>
        </span>
      </button>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="fixed inset-x-0 bottom-0 top-auto z-50 w-full translate-x-0 translate-y-0 gap-0 overflow-hidden rounded-t-[28px] border bg-background p-0 max-md:max-h-[calc(100dvh-1rem)] max-md:max-w-none sm:inset-y-6 sm:left-auto sm:right-6 sm:top-0 sm:h-[calc(100vh-3rem)] sm:max-w-[430px] sm:rounded-[28px]">
          <div className="flex max-h-[calc(100dvh-1rem)] min-h-0 flex-col sm:h-full sm:max-h-none">
            <div className="shrink-0 border-b hairline bg-background px-5 pb-5 pt-6 sm:px-6">
              <div className="mx-auto mb-4 h-1.5 w-14 rounded-full bg-border sm:hidden" />
              <DialogHeader className="space-y-2 text-left">
                <DialogTitle className="font-serif text-[30px] leading-none">Ton panier</DialogTitle>
                <DialogDescription className="max-w-[34ch] text-sm leading-6">
                  Regroupe les plats classiques et les compositions personnalisées au même endroit.
                </DialogDescription>
              </DialogHeader>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-6">
              <div className="rounded-[22px] border hairline bg-surface/80 p-4">
                <label htmlFor="customer-name" className="micro-label block">
                  Votre nom
                </label>
                <input
                  id="customer-name"
                  value={customerName}
                  onChange={(event) => setCustomerName(event.target.value)}
                  placeholder="Ex: Ayoub"
                  className={`mt-3 h-12 w-full rounded-2xl border bg-background px-4 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary ${
                    isNameValid ? "hairline" : "border-red-500/70"
                  }`}
                  aria-required="true"
                />
                {!isNameValid ? (
                  <p className="mt-2 text-xs text-red-600 dark:text-red-400">
                    Le nom est obligatoire pour envoyer la commande.
                  </p>
                ) : null}
              </div>

              <div className="mt-5 rounded-[22px] border hairline bg-surface/80 p-4">
                <label htmlFor="order-instructions" className="micro-label block">
                  Instructions de commande
                </label>
                <textarea
                  id="order-instructions"
                  value={orderInstructions}
                  onChange={(event) => setOrderInstructions(event.target.value)}
                  placeholder="Ex: sans oignons, sauce à part, bien cuit..."
                  rows={4}
                  className="mt-3 w-full rounded-2xl border bg-background px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary hairline"
                />
                <p className="mt-2 text-xs text-muted-foreground">
                  Ajoute ici les détails de préparation à transmettre avec la commande.
                </p>
              </div>

              <div className="mt-5">
                <DeliveryLocation
                  className="p-0 bg-transparent border-0 shadow-none"
                  initialAddress={deliveryAddress}
                  onSubmit={(payload: { address: string }) => setDeliveryAddress(payload.address)}
                />
              </div>

              <div className="mt-5 space-y-3">
                {items.length > 0 ? (
                  items.map((item) => (
                    <div key={item.key} className="rounded-[22px] border hairline bg-surface/78 p-4">
                      <div className="flex items-start gap-3">
                        {item.image ? (
                          <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl border hairline bg-background">
                            <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
                          </div>
                        ) : null}
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <h3 className="font-medium">{item.title}</h3>
                              {item.subtitle ? <p className="mt-1 text-sm text-muted-foreground">{item.subtitle}</p> : null}
                            </div>
                            <button
                              type="button"
                              onClick={() => removeItem(item.key)}
                              className="flex h-9 w-9 items-center justify-center rounded-full border hairline text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                              aria-label={`Supprimer ${item.title}`}
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>

                          <div className="mt-3 flex flex-wrap gap-2">
                            {item.details.map((detail) => (
                              <span key={detail} className="chip !bg-background/70">
                                {detail}
                              </span>
                            ))}
                          </div>

                          <div className="mt-4 flex items-center justify-between gap-3">
                            <div className="inline-flex items-center rounded-full border hairline bg-background p-1">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.key, item.quantity - 1)}
                                className="flex h-8 w-8 items-center justify-center rounded-full text-sm transition-colors hover:bg-muted"
                              >
                                -
                              </button>
                              <span className="min-w-10 text-center font-mono text-sm">{item.quantity}</span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.key, item.quantity + 1)}
                                className="flex h-8 w-8 items-center justify-center rounded-full text-sm transition-colors hover:bg-muted"
                              >
                                +
                              </button>
                            </div>
                            <div className="text-right">
                              <span className="font-mono text-sm font-semibold text-primary">
                                {item.price ? `${item.price * item.quantity} DH` : ""}
                              </span>
                              {item.price && item.quantity > 1 ? (
                                <span className="block text-[10px] text-muted-foreground">({item.price} DH/u)</span>
                              ) : null}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="rounded-[24px] border border-dashed hairline bg-surface/60 p-6 text-sm leading-7 text-muted-foreground">
                    Le panier est vide pour le moment. Ajoute un plat depuis le menu ou compose une assiette
                    personnalisée.
                  </div>
                )}
              </div>
            </div>

            <div className="shrink-0 border-t hairline bg-background px-5 py-5 pb-[calc(env(safe-area-inset-bottom)+1.25rem)] space-y-3 sm:px-6">
              <div className="flex items-center justify-between text-sm">
                <span className="micro-label">Total articles</span>
                <span className="font-mono text-base">{itemCount}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="micro-label">Total prix</span>
                <span className="font-mono text-base font-bold text-primary">{totalOrderPrice} DH</span>
              </div>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={resetCart}
                  disabled={items.length === 0 && customerName.length === 0}
                  className="ghost-btn justify-center border-red-500 bg-red-600 text-white hover:!bg-red-700 hover:!text-white disabled:cursor-not-allowed disabled:opacity-50 dark:border-red-400 dark:bg-red-500 dark:hover:!bg-red-400"
                >
                  Vider le panier
                </button>
                <button
                  type="button"
                  onClick={handleFinalizeOrder}
                  disabled={!canSendOrder}
                  className={`ghost-btn flex-1 justify-center border-primary bg-primary text-primary-foreground ${
                    canSendOrder ? "" : "cursor-not-allowed opacity-50"
                  }`}
                >
                  Finaliser la commande
                </button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
