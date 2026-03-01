"use client"

import { useState } from "react"
import {
  ArrowLeft,
  Star,
  Check,
  CreditCard,
  Smartphone,
  Building2,
  Copy,
  CheckCheck,
  QrCode,
  Banknote,
  Lock,
  Wifi,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { PropinAppLogo } from "@/components/propinapp-logo"
import { cn } from "@/lib/utils"

const PRESET_AMOUNTS = [500, 1000, 1500, 2000, 3000, 5000]

const PAYMENT_METHODS = [
  { id: "card", label: "Tarjeta", description: "Débito o crédito", icon: CreditCard },
  { id: "wallet", label: "Billetera Virtual", description: "Mercado Pago, Ualá y más", icon: Smartphone },
  { id: "transfer", label: "Transferencia", description: "CBU / Alias bancario", icon: Building2 },
]

const WALLETS = [
  { id: "mp", label: "Mercado Pago", color: "#009EE3", initials: "MP" },
  { id: "uala", label: "Ualá", color: "#5C2D91", initials: "U" },
  { id: "naranja", label: "Naranja X", color: "#FF5000", initials: "NX" },
  { id: "modo", label: "MODO", color: "#1A1A2E", initials: "M" },
]

const RATINGS = [1, 2, 3, 4, 5]

type PaymentStep = "amount" | "payment" | "card-form" | "wallet-select" | "wallet-qr" | "transfer-info" | "processing" | "success"

function formatCardNumber(value: string) {
  return value.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim()
}

function formatExpiry(value: string) {
  const clean = value.replace(/\D/g, "").slice(0, 4)
  if (clean.length >= 3) return clean.slice(0, 2) + "/" + clean.slice(2)
  return clean
}

function maskCardNumber(value: string) {
  const digits = value.replace(/\s/g, "")
  if (digits.length < 4) return value
  return "•••• •••• •••• " + digits.slice(-4)
}

export function TipPayment({ onBack }: { onBack: () => void }) {
  const [step, setStep] = useState<PaymentStep>("amount")
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null)
  const [customAmount, setCustomAmount] = useState("")
  const [rating, setRating] = useState(0)
  const [hoveredRating, setHoveredRating] = useState(0)
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null)
  const [selectedWallet, setSelectedWallet] = useState<string | null>(null)
  const [copied, setCopied] = useState<string | null>(null)

  // Card form state
  const [cardNumber, setCardNumber] = useState("")
  const [cardName, setCardName] = useState("")
  const [cardExpiry, setCardExpiry] = useState("")
  const [cardCvv, setCardCvv] = useState("")
  const [cardFocused, setCardFocused] = useState<string | null>(null)

  const amount = selectedAmount ?? (customAmount ? parseInt(customAmount) : 0)
  const tipRef = `#TIP-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 9000) + 1000).padStart(4, "0")}`

  const isCardValid =
    cardNumber.replace(/\s/g, "").length === 16 &&
    cardName.trim().length >= 3 &&
    cardExpiry.length === 5 &&
    cardCvv.length >= 3

  function handleCopyText(text: string, key: string) {
    navigator.clipboard.writeText(text)
    setCopied(key)
    setTimeout(() => setCopied(null), 2000)
  }

  function handleMethodContinue() {
    if (selectedMethod === "card") setStep("card-form")
    else if (selectedMethod === "wallet") setStep("wallet-select")
    else if (selectedMethod === "transfer") setStep("transfer-info")
  }

  function simulatePayment() {
    setStep("processing")
    setTimeout(() => setStep("success"), 2500)
  }

  // ─────────────────── SUCCESS ───────────────────
  if (step === "success") {
    const methodLabel = selectedMethod === "card" ? "Tarjeta" : selectedMethod === "wallet" ? "Billetera Virtual" : "Transferencia"
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
        <div className="mx-auto w-full max-w-md text-center">
          {/* Check animado */}
          <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-primary/10 ring-8 ring-primary/5">
            <Check className="h-12 w-12 text-primary" strokeWidth={2.5} />
          </div>

          <h1 className="text-3xl font-bold text-foreground">¡Propina enviada!</h1>
          <p className="mt-2 text-muted-foreground">
            Tu propina de{" "}
            <span className="font-semibold text-foreground">${amount.toLocaleString("es-AR")}</span>{" "}
            fue acreditada con éxito.
          </p>

          {rating > 0 && (
            <div className="mt-4 flex items-center justify-center gap-1">
              {RATINGS.map((r) => (
                <Star
                  key={r}
                  className={cn("h-5 w-5", r <= rating ? "fill-primary text-primary" : "text-muted-foreground/20")}
                />
              ))}
            </div>
          )}

          {/* Comprobante */}
          <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-card text-left">
            {/* Header del comprobante */}
            <div className="bg-primary/5 px-6 py-4 border-b border-border">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Comprobante</p>
            </div>
            <div className="p-6 flex flex-col gap-4">
              {/* Mozo */}
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-secondary text-lg font-bold text-foreground">
                  ML
                </div>
                <div>
                  <p className="font-semibold text-foreground">Martin Lopez</p>
                  <p className="text-sm text-muted-foreground">Mozo · La Parrilla del Centro</p>
                </div>
              </div>
              {/* Detalles */}
              <div className="grid gap-3 border-t border-border pt-4">
                {[
                  { label: "Monto", value: `$${amount.toLocaleString("es-AR")}`, bold: true },
                  { label: "Medio de pago", value: methodLabel },
                  { label: "Referencia", value: tipRef, mono: true },
                  { label: "Fecha", value: new Date().toLocaleDateString("es-AR", { day: "2-digit", month: "long", year: "numeric" }) },
                  { label: "Estado", value: "Acreditado", green: true },
                ].map(({ label, value, bold, mono, green }) => (
                  <div key={label} className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{label}</span>
                    <span
                      className={cn(
                        "text-right",
                        bold && "font-bold text-lg text-foreground",
                        mono && "font-mono text-foreground",
                        green && "font-semibold text-primary",
                        !bold && !mono && !green && "text-foreground"
                      )}
                    >
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <Button onClick={onBack} variant="outline" className="mt-6 w-full h-12">
            Volver al inicio
          </Button>
        </div>
      </div>
    )
  }

  // ─────────────────── PROCESSING ───────────────────
  if (step === "processing") {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
        <div className="mx-auto w-full max-w-md text-center">
          <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-primary/10">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary/20 border-t-primary" />
          </div>
          <h2 className="text-xl font-bold text-foreground">Procesando pago...</h2>
          <p className="mt-2 text-sm text-muted-foreground">Estamos acreditando tu propina de ${amount.toLocaleString("es-AR")}</p>
          <div className="mt-8 flex items-center justify-center gap-2 text-xs text-muted-foreground">
            <Lock className="h-3.5 w-3.5" />
            <span>Transacción cifrada de extremo a extremo</span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex h-14 max-w-lg items-center gap-3 px-4">
          <button
            onClick={() => {
              const prev: Record<PaymentStep, PaymentStep> = {
                amount: "amount",
                payment: "amount",
                "card-form": "payment",
                "wallet-select": "payment",
                "wallet-qr": "wallet-select",
                "transfer-info": "payment",
                processing: "payment",
                success: "payment",
              }
              if (step === "amount") onBack()
              else setStep(prev[step])
            }}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            aria-label="Volver"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <PropinAppLogo size="sm" />
          {/* Progress */}
          <div className="ml-auto flex items-center gap-1.5">
            {(["amount", "payment", "card-form"] as const).map((s, i) => {
              const stepOrder: PaymentStep[] = ["amount", "payment", "card-form", "wallet-select", "wallet-qr", "transfer-info"]
              const current = stepOrder.indexOf(step)
              const fill = i < current || (i === 0 && step === "amount") || (i === 1 && ["payment", "card-form", "wallet-select", "wallet-qr", "transfer-info"].includes(step)) || (i === 2 && ["card-form", "wallet-select", "wallet-qr", "transfer-info"].includes(step))
              return (
                <div
                  key={s}
                  className={cn(
                    "h-1.5 rounded-full transition-all",
                    fill ? "bg-primary" : "bg-border",
                    i === 0 ? "w-8" : i === 1 ? "w-5" : "w-5"
                  )}
                />
              )
            })}
          </div>
        </div>
      </header>

      <main className="flex flex-1 flex-col items-center px-4 py-8">
        <div className="w-full max-w-md">

          {/* Waiter info - always visible */}
          <div className="mb-8 flex items-center gap-4">
            <div className="relative">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary text-xl font-bold text-foreground">
                ML
              </div>
              <div className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary">
                <Check className="h-3 w-3 text-primary-foreground" strokeWidth={3} />
              </div>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground">Martin Lopez</h2>
              <p className="text-sm text-muted-foreground">La Parrilla del Centro · Mesa 12</p>
            </div>
            {step !== "amount" && (
              <div className="ml-auto text-right">
                <p className="text-2xl font-bold text-foreground">${amount.toLocaleString("es-AR")}</p>
                <p className="text-xs text-muted-foreground">propina</p>
              </div>
            )}
          </div>

          {/* ─── STEP: AMOUNT ─── */}
          {step === "amount" && (
            <div className="flex flex-col gap-6">
              <div>
                <label className="mb-3 block text-sm font-medium text-foreground">
                  Seleccioná el monto de la propina
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {PRESET_AMOUNTS.map((preset) => (
                    <button
                      key={preset}
                      onClick={() => { setSelectedAmount(preset); setCustomAmount("") }}
                      className={cn(
                        "flex h-14 items-center justify-center rounded-xl border text-base font-semibold transition-all",
                        selectedAmount === preset
                          ? "border-primary bg-primary/10 text-primary shadow-sm"
                          : "border-border bg-card text-foreground hover:border-primary/30 hover:bg-secondary"
                      )}
                    >
                      ${preset.toLocaleString("es-AR")}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="custom-amount" className="mb-2 block text-sm font-medium text-foreground">
                  O ingresá otro monto
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-semibold text-muted-foreground">$</span>
                  <input
                    id="custom-amount"
                    type="number"
                    placeholder="0"
                    value={customAmount}
                    onChange={(e) => { setCustomAmount(e.target.value); setSelectedAmount(null) }}
                    className="h-14 w-full rounded-xl border border-border bg-card pl-8 pr-4 text-lg font-semibold text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
              </div>

              <div>
                <label className="mb-3 block text-sm font-medium text-foreground">
                  Calificá la atención (opcional)
                </label>
                <div className="flex items-center gap-2">
                  {RATINGS.map((r) => (
                    <button
                      key={r}
                      onClick={() => setRating(r)}
                      onMouseEnter={() => setHoveredRating(r)}
                      onMouseLeave={() => setHoveredRating(0)}
                      className="p-1 transition-transform hover:scale-110"
                      aria-label={`Calificar ${r} de 5 estrellas`}
                    >
                      <Star
                        className={cn(
                          "h-8 w-8 transition-colors",
                          r <= (hoveredRating || rating)
                            ? "fill-primary text-primary"
                            : "text-muted-foreground/30"
                        )}
                      />
                    </button>
                  ))}
                  {rating > 0 && (
                    <span className="ml-2 text-sm text-muted-foreground">
                      {["", "Mala", "Regular", "Buena", "Muy buena", "Excelente"][rating]}
                    </span>
                  )}
                </div>
              </div>

              <Button
                onClick={() => setStep("payment")}
                disabled={amount <= 0}
                className="w-full h-14 text-base font-semibold disabled:opacity-40"
                size="lg"
              >
                Continuar con ${amount > 0 ? amount.toLocaleString("es-AR") : "0"}
              </Button>
              <p className="text-center text-xs text-muted-foreground -mt-3">
                <Lock className="inline h-3 w-3 mr-1 -mt-0.5" />
                Transacción protegida con cifrado de extremo a extremo
              </p>
            </div>
          )}

          {/* ─── STEP: PAYMENT METHOD ─── */}
          {step === "payment" && (
            <div className="flex flex-col gap-6">
              <div>
                <h3 className="text-lg font-semibold text-foreground">Medio de pago</h3>
                <p className="text-sm text-muted-foreground mt-1">Elegí cómo querés pagar tu propina</p>
              </div>

              <div className="flex flex-col gap-3">
                {PAYMENT_METHODS.map((method) => (
                  <button
                    key={method.id}
                    onClick={() => setSelectedMethod(method.id)}
                    className={cn(
                      "flex items-center gap-4 rounded-2xl border p-4 transition-all text-left",
                      selectedMethod === method.id
                        ? "border-primary bg-primary/5 shadow-sm"
                        : "border-border bg-card hover:border-primary/30 hover:bg-secondary/40"
                    )}
                  >
                    <div className={cn(
                      "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-colors",
                      selectedMethod === method.id ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"
                    )}>
                      <method.icon className="h-6 w-6" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-foreground">{method.label}</p>
                      <p className="text-sm text-muted-foreground">{method.description}</p>
                    </div>
                    <div className={cn(
                      "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors",
                      selectedMethod === method.id ? "border-primary bg-primary" : "border-border"
                    )}>
                      {selectedMethod === method.id && (
                        <Check className="h-3 w-3 text-primary-foreground" strokeWidth={3} />
                      )}
                    </div>
                  </button>
                ))}
              </div>

              <Button
                onClick={handleMethodContinue}
                disabled={!selectedMethod}
                className="w-full h-14 text-base font-semibold disabled:opacity-40"
                size="lg"
              >
                Continuar
              </Button>
            </div>
          )}

          {/* ─── STEP: CARD FORM ─── */}
          {step === "card-form" && (
            <div className="flex flex-col gap-6">
              <div>
                <h3 className="text-lg font-semibold text-foreground">Datos de la tarjeta</h3>
                <p className="text-sm text-muted-foreground mt-1">Débito o crédito, Visa · Mastercard · Amex</p>
              </div>

              {/* Vista previa de la tarjeta */}
              <div className="relative h-48 w-full rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 p-6 text-white shadow-xl overflow-hidden">
                {/* Fondo decorativo */}
                <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-white/5" />
                <div className="absolute -bottom-12 -left-6 h-40 w-40 rounded-full bg-white/5" />
                {/* Chip + contactless */}
                <div className="flex items-center justify-between">
                  <div className="h-8 w-11 rounded-md bg-amber-400/80" />
                  <Wifi className="h-5 w-5 rotate-90 text-white/50" />
                </div>
                {/* Número */}
                <p className="mt-5 font-mono text-xl tracking-widest">
                  {cardNumber
                    ? (cardFocused === "number" ? formatCardNumber(cardNumber) : maskCardNumber(cardNumber))
                    : "•••• •••• •••• ••••"}
                </p>
                {/* Nombre y vencimiento */}
                <div className="mt-4 flex items-end justify-between">
                  <div>
                    <p className="text-xs uppercase text-white/50">Titular</p>
                    <p className="font-semibold tracking-wider uppercase text-sm">
                      {cardName || "NOMBRE APELLIDO"}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs uppercase text-white/50">Vence</p>
                    <p className="font-mono font-semibold">{cardExpiry || "MM/AA"}</p>
                  </div>
                </div>
              </div>

              {/* Formulario */}
              <div className="flex flex-col gap-4">
                {/* Número de tarjeta */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-foreground">Número de tarjeta</label>
                  <div className="relative">
                    <input
                      type="text"
                      inputMode="numeric"
                      placeholder="0000 0000 0000 0000"
                      value={formatCardNumber(cardNumber)}
                      onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, "").slice(0, 16))}
                      onFocus={() => setCardFocused("number")}
                      onBlur={() => setCardFocused(null)}
                      className="h-12 w-full rounded-xl border border-border bg-card px-4 pr-12 font-mono text-base text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                    <CreditCard className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground/50" />
                  </div>
                </div>

                {/* Nombre del titular */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-foreground">Nombre del titular</label>
                  <input
                    type="text"
                    placeholder="Como figura en la tarjeta"
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value.toUpperCase())}
                    className="h-12 w-full rounded-xl border border-border bg-card px-4 text-base text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                {/* Vencimiento + CVV */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-foreground">Vencimiento</label>
                    <input
                      type="text"
                      inputMode="numeric"
                      placeholder="MM/AA"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(formatExpiry(e.target.value))}
                      maxLength={5}
                      className="h-12 w-full rounded-xl border border-border bg-card px-4 font-mono text-base text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-foreground">CVV</label>
                    <div className="relative">
                      <input
                        type="password"
                        inputMode="numeric"
                        placeholder="•••"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, "").slice(0, 4))}
                        maxLength={4}
                        className="h-12 w-full rounded-xl border border-border bg-card px-4 font-mono text-base text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                      />
                      <Lock className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/40" />
                    </div>
                  </div>
                </div>
              </div>

              <Button
                onClick={simulatePayment}
                disabled={!isCardValid}
                className="w-full h-14 text-base font-semibold disabled:opacity-40"
                size="lg"
              >
                Pagar ${amount.toLocaleString("es-AR")}
              </Button>
              <p className="text-center text-xs text-muted-foreground -mt-3">
                <Lock className="inline h-3 w-3 mr-1 -mt-0.5" />
                Tus datos están cifrados y protegidos
              </p>
            </div>
          )}

          {/* ─── STEP: WALLET SELECT ─── */}
          {step === "wallet-select" && (
            <div className="flex flex-col gap-6">
              <div>
                <h3 className="text-lg font-semibold text-foreground">Elegí tu billetera</h3>
                <p className="text-sm text-muted-foreground mt-1">Seleccioná la app con la que vas a pagar</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {WALLETS.map((w) => (
                  <button
                    key={w.id}
                    onClick={() => setSelectedWallet(w.id)}
                    className={cn(
                      "flex flex-col items-center gap-3 rounded-2xl border p-5 transition-all",
                      selectedWallet === w.id
                        ? "border-primary bg-primary/5 shadow-sm"
                        : "border-border bg-card hover:border-primary/30 hover:bg-secondary/40"
                    )}
                  >
                    <div
                      className="flex h-14 w-14 items-center justify-center rounded-2xl text-white font-bold text-lg shadow-md"
                      style={{ backgroundColor: w.color }}
                    >
                      {w.initials}
                    </div>
                    <span className="text-sm font-medium text-foreground">{w.label}</span>
                    {selectedWallet === w.id && (
                      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary">
                        <Check className="h-3 w-3 text-primary-foreground" strokeWidth={3} />
                      </div>
                    )}
                  </button>
                ))}
              </div>

              <Button
                onClick={() => setStep("wallet-qr")}
                disabled={!selectedWallet}
                className="w-full h-14 text-base font-semibold disabled:opacity-40"
                size="lg"
              >
                Ver código QR
              </Button>
            </div>
          )}

          {/* ─── STEP: WALLET QR ─── */}
          {step === "wallet-qr" && (
            <div className="flex flex-col gap-6">
              <div>
                <h3 className="text-lg font-semibold text-foreground">Escaneá el QR</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Abrí {WALLETS.find(w => w.id === selectedWallet)?.label} y escaneá este código para pagar $
                  {amount.toLocaleString("es-AR")}
                </p>
              </div>

              {/* QR simulado */}
              <div className="flex flex-col items-center">
                <div className="rounded-2xl border-2 border-border bg-card p-6 shadow-inner">
                  <div className="relative h-52 w-52">
                    {/* QR SVG pattern simulado */}
                    <svg viewBox="0 0 200 200" className="h-full w-full">
                      {/* Position blocks */}
                      {[[10, 10], [130, 10], [10, 130]].map(([x, y], i) => (
                        <g key={i}>
                          <rect x={x} y={y} width={60} height={60} rx={8} fill="currentColor" className="text-foreground" />
                          <rect x={x + 8} y={y + 8} width={44} height={44} rx={4} fill="currentColor" className="text-card" />
                          <rect x={x + 16} y={y + 16} width={28} height={28} rx={2} fill="currentColor" className="text-foreground" />
                        </g>
                      ))}
                      {/* Random data cells */}
                      {Array.from({ length: 80 }, (_, i) => {
                        const x = (i % 10) * 18 + 16
                        const y = Math.floor(i / 10) * 18 + 16
                        const inCorner = (x < 90 && y < 90) || (x > 110 && y < 90) || (x < 90 && y > 110)
                        if (inCorner) return null
                        return Math.random() > 0.5 ? (
                          <rect key={i} x={x} y={y} width={12} height={12} rx={2} fill="currentColor" className="text-foreground" />
                        ) : null
                      })}
                      {/* Logo centro */}
                      <rect x={82} y={82} width={36} height={36} rx={6} fill="currentColor" className="text-card" />
                      <rect x={84} y={84} width={32} height={32} rx={4} fill="currentColor" className="text-primary" />
                      <text x={100} y={105} textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">P</text>
                    </svg>
                  </div>
                </div>

                {/* Wallet seleccionada */}
                <div className="mt-4 flex items-center gap-2">
                  <div
                    className="flex h-7 w-7 items-center justify-center rounded-lg text-white text-xs font-bold"
                    style={{ backgroundColor: WALLETS.find(w => w.id === selectedWallet)?.color }}
                  >
                    {WALLETS.find(w => w.id === selectedWallet)?.initials}
                  </div>
                  <span className="text-sm text-muted-foreground">
                    Pagar con {WALLETS.find(w => w.id === selectedWallet)?.label}
                  </span>
                </div>

                <p className="mt-3 text-xs text-muted-foreground text-center">
                  El QR expira en <span className="font-semibold text-foreground">5:00</span> minutos
                </p>
              </div>

              {/* Info */}
              <div className="rounded-xl bg-secondary/50 p-4 flex items-start gap-3">
                <QrCode className="h-5 w-5 shrink-0 text-muted-foreground mt-0.5" />
                <div className="text-sm text-muted-foreground">
                  <p className="font-medium text-foreground mb-0.5">¿Cómo pagar con QR?</p>
                  <ol className="list-decimal ml-4 space-y-1">
                    <li>Abrí {WALLETS.find(w => w.id === selectedWallet)?.label} en tu celular</li>
                    <li>Tocá el ícono de QR o "Escanear"</li>
                    <li>Apuntá la cámara a este código</li>
                    <li>Confirmá el pago de ${amount.toLocaleString("es-AR")}</li>
                  </ol>
                </div>
              </div>

              <Button
                onClick={simulatePayment}
                className="w-full h-14 text-base font-semibold"
                size="lg"
              >
                Confirmar pago (simulación)
              </Button>
            </div>
          )}

          {/* ─── STEP: TRANSFER INFO ─── */}
          {step === "transfer-info" && (
            <div className="flex flex-col gap-6">
              <div>
                <h3 className="text-lg font-semibold text-foreground">Datos para la transferencia</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Transferí exactamente <span className="font-semibold text-foreground">${amount.toLocaleString("es-AR")}</span> a la siguiente cuenta
                </p>
              </div>

              {/* Datos bancarios */}
              <div className="rounded-2xl border border-border bg-card overflow-hidden">
                {[
                  { label: "Titular", value: "Martin Lopez", copyKey: "name" },
                  { label: "CUIL/CUIT", value: "20-32145678-9", copyKey: "cuil" },
                  { label: "CBU", value: "0000003100012345678901", copyKey: "cbu" },
                  { label: "Alias", value: "PROPIN.ML.2026", copyKey: "alias" },
                  { label: "Banco", value: "Banco Nación Argentina", copyKey: "bank" },
                  { label: "Monto exacto", value: `$${amount.toLocaleString("es-AR")}`, copyKey: "amount", highlight: true },
                ].map(({ label, value, copyKey, highlight }, i, arr) => (
                  <div
                    key={label}
                    className={cn(
                      "flex items-center justify-between gap-4 px-5 py-4",
                      i < arr.length - 1 && "border-b border-border",
                      highlight && "bg-primary/5"
                    )}
                  >
                    <div className="min-w-0">
                      <p className="text-xs text-muted-foreground">{label}</p>
                      <p className={cn(
                        "font-mono text-sm mt-0.5 truncate",
                        highlight ? "font-bold text-primary text-base" : "text-foreground"
                      )}>
                        {value}
                      </p>
                    </div>
                    <button
                      onClick={() => handleCopyText(value, copyKey)}
                      className="shrink-0 flex h-8 w-8 items-center justify-center rounded-lg bg-secondary text-muted-foreground hover:bg-secondary/70 hover:text-foreground transition-colors"
                      aria-label={`Copiar ${label}`}
                    >
                      {copied === copyKey
                        ? <CheckCheck className="h-4 w-4 text-primary" />
                        : <Copy className="h-4 w-4" />}
                    </button>
                  </div>
                ))}
              </div>

              {/* Aviso */}
              <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 flex items-start gap-3">
                <Banknote className="h-5 w-5 shrink-0 text-amber-500 mt-0.5" />
                <div className="text-sm">
                  <p className="font-medium text-foreground mb-0.5">Importante</p>
                  <p className="text-muted-foreground">
                    La propina se acredita al instante si transferís desde el mismo banco, o en hasta 24hs desde otros. Ingresá exactamente el monto indicado.
                  </p>
                </div>
              </div>

              <Button
                onClick={simulatePayment}
                className="w-full h-14 text-base font-semibold"
                size="lg"
              >
                Ya transferí · Confirmar
              </Button>
            </div>
          )}

        </div>
      </main>
    </div>
  )
}
