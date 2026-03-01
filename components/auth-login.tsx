"use client"

import { useState } from "react"
import {
    ArrowLeft,
    Mail,
    Lock,
    Eye,
    EyeOff,
    User,
    Building2,
    CreditCard,
    CheckCircle2,
    ArrowRight,
    AlertCircle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { PropinAppLogo } from "@/components/propinapp-logo"
import { cn } from "@/lib/utils"

type AuthMode = "login" | "register" | "forgot" | "forgot-success" | "register-success"

const DEMO_EMAIL = "mozo@propinapp.com"
const DEMO_PASSWORD = "1234"

function InputField({
    id,
    label,
    type = "text",
    placeholder,
    value,
    onChange,
    icon: Icon,
    error,
    hint,
    rightElement,
}: {
    id: string
    label: string
    type?: string
    placeholder: string
    value: string
    onChange: (v: string) => void
    icon: React.ElementType
    error?: string
    hint?: string
    rightElement?: React.ReactNode
}) {
    return (
        <div className="flex flex-col gap-1.5">
            <label htmlFor={id} className="text-sm font-medium text-foreground">
                {label}
            </label>
            <div className="relative">
                <Icon className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                    id={id}
                    type={type}
                    placeholder={placeholder}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className={cn(
                        "h-12 w-full rounded-xl border bg-card pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-colors",
                        error ? "border-destructive focus:border-destructive" : "border-border focus:border-primary",
                        rightElement && "pr-12"
                    )}
                />
                {rightElement && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">{rightElement}</div>
                )}
            </div>
            {error && (
                <p className="flex items-center gap-1 text-xs text-destructive">
                    <AlertCircle className="h-3 w-3" />
                    {error}
                </p>
            )}
            {hint && !error && <p className="text-xs text-muted-foreground">{hint}</p>}
        </div>
    )
}

export function AuthLogin({
    onBack,
    onSuccess,
}: {
    onBack: () => void
    onSuccess: () => void
}) {
    const [mode, setMode] = useState<AuthMode>("login")

    // Login state
    const [loginEmail, setLoginEmail] = useState("")
    const [loginPassword, setLoginPassword] = useState("")
    const [showLoginPass, setShowLoginPass] = useState(false)
    const [loginError, setLoginError] = useState("")
    const [remember, setRemember] = useState(false)
    const [loginLoading, setLoginLoading] = useState(false)

    // Register state
    const [regName, setRegName] = useState("")
    const [regRestaurant, setRegRestaurant] = useState("")
    const [regEmail, setRegEmail] = useState("")
    const [regPassword, setRegPassword] = useState("")
    const [regConfirm, setRegConfirm] = useState("")
    const [regCBU, setRegCBU] = useState("")
    const [showRegPass, setShowRegPass] = useState(false)
    const [regLoading, setRegLoading] = useState(false)
    const [regErrors, setRegErrors] = useState<Record<string, string>>({})

    // Forgot state
    const [forgotEmail, setForgotEmail] = useState("")
    const [forgotLoading, setForgotLoading] = useState(false)

    function handleLogin() {
        setLoginError("")
        if (!loginEmail || !loginPassword) {
            setLoginError("Completá todos los campos.")
            return
        }
        if (loginEmail !== DEMO_EMAIL || loginPassword !== DEMO_PASSWORD) {
            setLoginError("Email o contraseña incorrectos. Usá mozo@propinapp.com / 1234")
            return
        }
        setLoginLoading(true)
        setTimeout(() => {
            setLoginLoading(false)
            onSuccess()
        }, 1500)
    }

    function handleRegister() {
        const errors: Record<string, string> = {}
        if (!regName.trim()) errors.name = "Ingresá tu nombre completo."
        if (!regRestaurant.trim()) errors.restaurant = "Ingresá el nombre del restaurante."
        if (!regEmail.includes("@")) errors.email = "Email inválido."
        if (regPassword.length < 6) errors.password = "Mínimo 6 caracteres."
        if (regPassword !== regConfirm) errors.confirm = "Las contraseñas no coinciden."
        if (!regCBU.trim()) errors.cbu = "Ingresá tu CBU o alias."
        if (Object.keys(errors).length > 0) {
            setRegErrors(errors)
            return
        }
        setRegErrors({})
        setRegLoading(true)
        setTimeout(() => {
            setRegLoading(false)
            setMode("register-success")
            setTimeout(() => onSuccess(), 2000)
        }, 1800)
    }

    function handleForgot() {
        if (!forgotEmail.includes("@")) return
        setForgotLoading(true)
        setTimeout(() => {
            setForgotLoading(false)
            setMode("forgot-success")
        }, 1500)
    }

    // ── REGISTER SUCCESS ──
    if (mode === "register-success") {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
                <div className="mx-auto w-full max-w-sm text-center">
                    <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                        <CheckCircle2 className="h-10 w-10 text-primary" />
                    </div>
                    <h1 className="text-2xl font-bold text-foreground">¡Cuenta creada!</h1>
                    <p className="mt-2 text-muted-foreground">
                        Bienvenido a PropinApp. Ingresando a tu dashboard...
                    </p>
                    <div className="mt-6 flex justify-center">
                        <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary/20 border-t-primary" />
                    </div>
                </div>
            </div>
        )
    }

    // ── FORGOT SUCCESS ──
    if (mode === "forgot-success") {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
                <div className="mx-auto w-full max-w-sm text-center">
                    <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                        <Mail className="h-10 w-10 text-primary" />
                    </div>
                    <h1 className="text-2xl font-bold text-foreground">¡Email enviado!</h1>
                    <p className="mt-2 text-muted-foreground">
                        Revisá tu bandeja de entrada en{" "}
                        <span className="font-medium text-foreground">{forgotEmail}</span> para recuperar tu contraseña.
                    </p>
                    <Button
                        onClick={() => setMode("login")}
                        variant="outline"
                        className="mt-8 w-full h-12"
                    >
                        Volver al inicio de sesión
                    </Button>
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
                        onClick={onBack}
                        className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                        aria-label="Volver"
                    >
                        <ArrowLeft className="h-5 w-5" />
                    </button>
                    <PropinAppLogo size="sm" />
                </div>
            </header>

            <main className="flex flex-1 flex-col items-center px-4 py-10">
                <div className="w-full max-w-sm">

                    {/* ── FORGOT PASSWORD ── */}
                    {mode === "forgot" && (
                        <div className="flex flex-col gap-6">
                            <div className="text-center">
                                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                                    <Mail className="h-7 w-7 text-primary" />
                                </div>
                                <h1 className="text-2xl font-bold text-foreground">Recuperar contraseña</h1>
                                <p className="mt-2 text-sm text-muted-foreground">
                                    Te enviamos un link para restablecer tu contraseña.
                                </p>
                            </div>

                            <InputField
                                id="forgot-email"
                                label="Email"
                                type="email"
                                placeholder="tu@email.com"
                                value={forgotEmail}
                                onChange={setForgotEmail}
                                icon={Mail}
                            />

                            <Button
                                onClick={handleForgot}
                                disabled={!forgotEmail.includes("@") || forgotLoading}
                                className="w-full h-12 font-semibold"
                            >
                                {forgotLoading ? (
                                    <span className="flex items-center gap-2">
                                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground" />
                                        Enviando...
                                    </span>
                                ) : (
                                    "Enviar link de recuperación"
                                )}
                            </Button>

                            <button
                                onClick={() => setMode("login")}
                                className="text-center text-sm text-muted-foreground hover:text-foreground transition-colors"
                            >
                                ← Volver al inicio de sesión
                            </button>
                        </div>
                    )}

                    {/* ── LOGIN ── */}
                    {mode === "login" && (
                        <div className="flex flex-col gap-6">
                            <div className="text-center">
                                <h1 className="text-2xl font-bold text-foreground">Bienvenido de vuelta</h1>
                                <p className="mt-1 text-sm text-muted-foreground">
                                    Iniciá sesión para acceder a tu dashboard
                                </p>
                            </div>

                            {/* Demo hint */}
                            <div className="rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-muted-foreground">
                                <span className="font-medium text-foreground">Demo:</span>{" "}
                                mozo@propinapp.com / <span className="font-mono">1234</span>
                            </div>

                            <div className="flex flex-col gap-4">
                                <InputField
                                    id="login-email"
                                    label="Email"
                                    type="email"
                                    placeholder="tu@email.com"
                                    value={loginEmail}
                                    onChange={setLoginEmail}
                                    icon={Mail}
                                />
                                <InputField
                                    id="login-password"
                                    label="Contraseña"
                                    type={showLoginPass ? "text" : "password"}
                                    placeholder="••••••••"
                                    value={loginPassword}
                                    onChange={setLoginPassword}
                                    icon={Lock}
                                    error={loginError}
                                    rightElement={
                                        <button
                                            type="button"
                                            onClick={() => setShowLoginPass(!showLoginPass)}
                                            className="text-muted-foreground hover:text-foreground transition-colors"
                                        >
                                            {showLoginPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                        </button>
                                    }
                                />
                            </div>

                            <div className="flex items-center justify-between">
                                <label className="flex cursor-pointer items-center gap-2 text-sm text-muted-foreground">
                                    <div
                                        onClick={() => setRemember(!remember)}
                                        className={cn(
                                            "flex h-4 w-4 items-center justify-center rounded border transition-colors",
                                            remember ? "border-primary bg-primary" : "border-border bg-card"
                                        )}
                                    >
                                        {remember && <CheckCircle2 className="h-3 w-3 text-primary-foreground" />}
                                    </div>
                                    Recordarme
                                </label>
                                <button
                                    onClick={() => setMode("forgot")}
                                    className="text-sm text-primary hover:underline"
                                >
                                    ¿Olvidaste tu contraseña?
                                </button>
                            </div>

                            <Button
                                onClick={handleLogin}
                                disabled={loginLoading}
                                className="w-full h-12 font-semibold"
                            >
                                {loginLoading ? (
                                    <span className="flex items-center gap-2">
                                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground" />
                                        Ingresando...
                                    </span>
                                ) : (
                                    <>
                                        Iniciar sesión
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </>
                                )}
                            </Button>

                            <p className="text-center text-sm text-muted-foreground">
                                ¿No tenés cuenta?{" "}
                                <button
                                    onClick={() => setMode("register")}
                                    className="font-medium text-primary hover:underline"
                                >
                                    Registrate gratis
                                </button>
                            </p>
                        </div>
                    )}

                    {/* ── REGISTER ── */}
                    {mode === "register" && (
                        <div className="flex flex-col gap-6">
                            <div className="text-center">
                                <h1 className="text-2xl font-bold text-foreground">Crear cuenta de mozo</h1>
                                <p className="mt-1 text-sm text-muted-foreground">
                                    Empezá a recibir propinas digitales hoy
                                </p>
                            </div>

                            <div className="flex flex-col gap-4">
                                <InputField
                                    id="reg-name"
                                    label="Nombre completo"
                                    placeholder="Ej: Martin Lopez"
                                    value={regName}
                                    onChange={setRegName}
                                    icon={User}
                                    error={regErrors.name}
                                />
                                <InputField
                                    id="reg-restaurant"
                                    label="Restaurante / Local"
                                    placeholder="Ej: La Parrilla del Centro"
                                    value={regRestaurant}
                                    onChange={setRegRestaurant}
                                    icon={Building2}
                                    error={regErrors.restaurant}
                                />
                                <InputField
                                    id="reg-email"
                                    label="Email"
                                    type="email"
                                    placeholder="tu@email.com"
                                    value={regEmail}
                                    onChange={setRegEmail}
                                    icon={Mail}
                                    error={regErrors.email}
                                />
                                <InputField
                                    id="reg-password"
                                    label="Contraseña"
                                    type={showRegPass ? "text" : "password"}
                                    placeholder="Mínimo 6 caracteres"
                                    value={regPassword}
                                    onChange={setRegPassword}
                                    icon={Lock}
                                    error={regErrors.password}
                                    rightElement={
                                        <button
                                            type="button"
                                            onClick={() => setShowRegPass(!showRegPass)}
                                            className="text-muted-foreground hover:text-foreground transition-colors"
                                        >
                                            {showRegPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                        </button>
                                    }
                                />
                                <InputField
                                    id="reg-confirm"
                                    label="Confirmar contraseña"
                                    type="password"
                                    placeholder="Repetí tu contraseña"
                                    value={regConfirm}
                                    onChange={setRegConfirm}
                                    icon={Lock}
                                    error={regErrors.confirm}
                                />
                                <InputField
                                    id="reg-cbu"
                                    label="CBU o Alias bancario"
                                    placeholder="Ej: PROPIN.ML.2026"
                                    value={regCBU}
                                    onChange={setRegCBU}
                                    icon={CreditCard}
                                    error={regErrors.cbu}
                                    hint="Para recibir tus retiros directamente en tu cuenta"
                                />
                            </div>

                            <Button
                                onClick={handleRegister}
                                disabled={regLoading}
                                className="w-full h-12 font-semibold"
                            >
                                {regLoading ? (
                                    <span className="flex items-center gap-2">
                                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground" />
                                        Creando cuenta...
                                    </span>
                                ) : (
                                    "Crear cuenta"
                                )}
                            </Button>

                            <p className="text-center text-sm text-muted-foreground">
                                ¿Ya tenés cuenta?{" "}
                                <button
                                    onClick={() => setMode("login")}
                                    className="font-medium text-primary hover:underline"
                                >
                                    Iniciar sesión
                                </button>
                            </p>

                            <p className="text-center text-xs text-muted-foreground">
                                Al registrarte, aceptás nuestros{" "}
                                <span className="text-primary cursor-pointer hover:underline">Términos de uso</span>{" "}
                                y{" "}
                                <span className="text-primary cursor-pointer hover:underline">Política de privacidad</span>.
                            </p>
                        </div>
                    )}
                </div>
            </main>
        </div>
    )
}
