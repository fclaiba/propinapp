"use client"

import { useState } from "react"
import {
    ArrowLeft,
    Check,
    Edit2,
    X,
    LogOut,
    Star,
    Wallet,
    CreditCard,
    Lock,
    Copy,
    CheckCheck,
    Shield,
    Bell,
    ChevronRight,
    User,
    Building2,
    Clock,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { PropinAppLogo } from "@/components/propinapp-logo"
import { cn } from "@/lib/utils"

const PROFILE_DATA = {
    name: "Martin Lopez",
    initials: "ML",
    restaurant: "La Parrilla del Centro",
    shift: "Mar–Dom, 11:00–23:00",
    bio: "Mozo con 8 años de experiencia en gastronomía. Apasionado por el buen servicio.",
    email: "martin.lopez@propinapp.com",
    memberSince: "Enero 2025",
    cbu: "0000003100012345678901",
    alias: "PROPIN.ML.2026",
    bank: "Banco Nación Argentina",
    totalTips: 247,
    totalEarned: 1248300,
    avgRating: 4.7,
}

function EditableField({
    label,
    value,
    icon: Icon,
    onSave,
    multiline = false,
}: {
    label: string
    value: string
    icon: React.ElementType
    onSave: (v: string) => void
    multiline?: boolean
}) {
    const [editing, setEditing] = useState(false)
    const [draft, setDraft] = useState(value)

    function save() {
        onSave(draft)
        setEditing(false)
    }

    return (
        <div className="flex items-start gap-3 py-4 border-b border-border last:border-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-secondary mt-0.5">
                <Icon className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="flex-1 min-w-0">
                <p className="text-xs text-muted-foreground mb-0.5">{label}</p>
                {editing ? (
                    <div className="flex flex-col gap-2">
                        {multiline ? (
                            <textarea
                                value={draft}
                                onChange={(e) => setDraft(e.target.value)}
                                rows={3}
                                className="w-full rounded-xl border border-border bg-card px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none"
                            />
                        ) : (
                            <input
                                type="text"
                                value={draft}
                                onChange={(e) => setDraft(e.target.value)}
                                className="h-10 w-full rounded-xl border border-border bg-card px-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                            />
                        )}
                        <div className="flex gap-2">
                            <Button size="sm" onClick={save} className="h-8 text-xs">
                                <Check className="h-3 w-3 mr-1" /> Guardar
                            </Button>
                            <Button
                                size="sm"
                                variant="outline"
                                onClick={() => { setDraft(value); setEditing(false) }}
                                className="h-8 text-xs"
                            >
                                <X className="h-3 w-3" />
                            </Button>
                        </div>
                    </div>
                ) : (
                    <p className="text-sm text-foreground">{value}</p>
                )}
            </div>
            {!editing && (
                <button
                    onClick={() => { setDraft(value); setEditing(true) }}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
                    aria-label={`Editar ${label}`}
                >
                    <Edit2 className="h-3.5 w-3.5" />
                </button>
            )}
        </div>
    )
}

export function WaiterProfile({
    onBack,
    onLogout,
}: {
    onBack: () => void
    onLogout: () => void
}) {
    const [profile, setProfile] = useState(PROFILE_DATA)
    const [copied, setCopied] = useState<string | null>(null)
    const [showPasswordForm, setShowPasswordForm] = useState(false)
    const [newPassword, setNewPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [passwordSuccess, setPasswordSuccess] = useState(false)
    const [notificationsOn, setNotificationsOn] = useState(true)

    function handleCopy(text: string, key: string) {
        navigator.clipboard.writeText(text)
        setCopied(key)
        setTimeout(() => setCopied(null), 2000)
    }

    function handleSavePassword() {
        if (newPassword.length >= 6 && newPassword === confirmPassword) {
            setPasswordSuccess(true)
            setShowPasswordForm(false)
            setNewPassword("")
            setConfirmPassword("")
            setTimeout(() => setPasswordSuccess(false), 3000)
        }
    }

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <header className="sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur-xl">
                <div className="mx-auto flex h-16 max-w-2xl items-center justify-between px-4">
                    <div className="flex items-center gap-3">
                        <button
                            onClick={onBack}
                            className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                        >
                            <ArrowLeft className="h-5 w-5" />
                        </button>
                        <PropinAppLogo size="sm" />
                    </div>
                    <button
                        onClick={onLogout}
                        className="flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2 text-sm text-muted-foreground hover:text-destructive hover:border-destructive/30 transition-colors"
                    >
                        <LogOut className="h-4 w-4" />
                        Cerrar sesión
                    </button>
                </div>
            </header>

            <main className="mx-auto max-w-2xl px-4 py-8 space-y-6">

                {/* Avatar + Stats */}
                <div className="rounded-2xl border border-border bg-card p-6">
                    <div className="flex items-center gap-5">
                        <div className="relative">
                            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-2xl font-bold text-primary">
                                {profile.initials}
                            </div>
                            <div className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-primary shadow-md">
                                <Check className="h-3.5 w-3.5 text-primary-foreground" strokeWidth={3} />
                            </div>
                        </div>
                        <div className="flex-1 min-w-0">
                            <h1 className="text-xl font-bold text-foreground">{profile.name}</h1>
                            <p className="text-sm text-muted-foreground">{profile.restaurant}</p>
                            <p className="mt-1 text-xs text-muted-foreground">
                                Miembro desde {profile.memberSince}
                            </p>
                        </div>
                    </div>

                    {/* Stats */}
                    <div className="mt-6 grid grid-cols-3 gap-4 border-t border-border pt-6">
                        <div className="text-center">
                            <p className="text-2xl font-bold text-foreground">{profile.totalTips}</p>
                            <p className="text-xs text-muted-foreground">Propinas</p>
                        </div>
                        <div className="text-center border-x border-border">
                            <div className="flex items-center justify-center gap-1">
                                <p className="text-2xl font-bold text-foreground">{profile.avgRating}</p>
                                <Star className="h-4 w-4 fill-primary text-primary" />
                            </div>
                            <p className="text-xs text-muted-foreground">Calificación</p>
                        </div>
                        <div className="text-center">
                            <p className="text-2xl font-bold text-foreground">
                                ${(profile.totalEarned / 1000).toFixed(0)}K
                            </p>
                            <p className="text-xs text-muted-foreground">Total ganado</p>
                        </div>
                    </div>
                </div>

                {/* Datos personales */}
                <div className="rounded-2xl border border-border bg-card overflow-hidden">
                    <div className="px-6 py-4 border-b border-border bg-secondary/30">
                        <h2 className="text-sm font-semibold text-foreground flex items-center gap-2">
                            <User className="h-4 w-4 text-muted-foreground" />
                            Datos personales
                        </h2>
                    </div>
                    <div className="px-6">
                        <EditableField
                            label="Nombre completo"
                            value={profile.name}
                            icon={User}
                            onSave={(v) => setProfile((p) => ({ ...p, name: v }))}
                        />
                        <EditableField
                            label="Restaurante / Local"
                            value={profile.restaurant}
                            icon={Building2}
                            onSave={(v) => setProfile((p) => ({ ...p, restaurant: v }))}
                        />
                        <EditableField
                            label="Turno habitual"
                            value={profile.shift}
                            icon={Clock}
                            onSave={(v) => setProfile((p) => ({ ...p, shift: v }))}
                        />
                        <EditableField
                            label="Bio corta"
                            value={profile.bio}
                            icon={User}
                            onSave={(v) => setProfile((p) => ({ ...p, bio: v }))}
                            multiline
                        />
                    </div>
                </div>

                {/* Datos de cobro */}
                <div className="rounded-2xl border border-border bg-card overflow-hidden">
                    <div className="px-6 py-4 border-b border-border bg-secondary/30">
                        <h2 className="text-sm font-semibold text-foreground flex items-center gap-2">
                            <Wallet className="h-4 w-4 text-muted-foreground" />
                            Datos de cobro
                        </h2>
                    </div>
                    <div className="divide-y divide-border">
                        {[
                            { label: "CBU", value: profile.cbu, key: "cbu", mono: true },
                            { label: "Alias", value: profile.alias, key: "alias", mono: true },
                            { label: "Banco", value: profile.bank, key: "bank" },
                        ].map(({ label, value, key, mono }) => (
                            <div key={key} className="flex items-center gap-4 px-6 py-4">
                                <CreditCard className="h-4 w-4 shrink-0 text-muted-foreground" />
                                <div className="flex-1 min-w-0">
                                    <p className="text-xs text-muted-foreground">{label}</p>
                                    <p className={cn("text-sm text-foreground truncate mt-0.5", mono && "font-mono")}>{value}</p>
                                </div>
                                <button
                                    onClick={() => handleCopy(value, key)}
                                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-secondary text-muted-foreground hover:text-foreground transition-colors"
                                >
                                    {copied === key ? (
                                        <CheckCheck className="h-4 w-4 text-primary" />
                                    ) : (
                                        <Copy className="h-4 w-4" />
                                    )}
                                </button>
                            </div>
                        ))}
                    </div>
                    <div className="px-6 py-4 border-t border-border">
                        <Button variant="outline" size="sm" className="w-full gap-2">
                            <Edit2 className="h-4 w-4" />
                            Actualizar cuenta bancaria
                        </Button>
                    </div>
                </div>

                {/* Seguridad y preferencias */}
                <div className="rounded-2xl border border-border bg-card overflow-hidden">
                    <div className="px-6 py-4 border-b border-border bg-secondary/30">
                        <h2 className="text-sm font-semibold text-foreground flex items-center gap-2">
                            <Shield className="h-4 w-4 text-muted-foreground" />
                            Seguridad y preferencias
                        </h2>
                    </div>
                    <div className="divide-y divide-border">

                        {/* Notificaciones */}
                        <div className="flex items-center justify-between px-6 py-4">
                            <div className="flex items-center gap-3">
                                <Bell className="h-4 w-4 text-muted-foreground" />
                                <div>
                                    <p className="text-sm font-medium text-foreground">Notificaciones push</p>
                                    <p className="text-xs text-muted-foreground">Alerta al recibir cada propina</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setNotificationsOn(!notificationsOn)}
                                className={cn(
                                    "relative h-6 w-11 rounded-full transition-colors",
                                    notificationsOn ? "bg-primary" : "bg-border"
                                )}
                            >
                                <span
                                    className={cn(
                                        "absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform",
                                        notificationsOn && "translate-x-5"
                                    )}
                                />
                            </button>
                        </div>

                        {/* Cambiar contraseña */}
                        <div className="px-6 py-4">
                            <button
                                onClick={() => setShowPasswordForm(!showPasswordForm)}
                                className="flex w-full items-center justify-between"
                            >
                                <div className="flex items-center gap-3">
                                    <Lock className="h-4 w-4 text-muted-foreground" />
                                    <div className="text-left">
                                        <p className="text-sm font-medium text-foreground">Cambiar contraseña</p>
                                        <p className="text-xs text-muted-foreground">Última actualización: hace 3 meses</p>
                                    </div>
                                </div>
                                <ChevronRight className={cn("h-4 w-4 text-muted-foreground transition-transform", showPasswordForm && "rotate-90")} />
                            </button>

                            {showPasswordForm && (
                                <div className="mt-4 flex flex-col gap-3">
                                    {passwordSuccess && (
                                        <div className="flex items-center gap-2 rounded-xl border border-primary/20 bg-primary/5 px-3 py-2 text-sm text-primary">
                                            <CheckCheck className="h-4 w-4" /> Contraseña actualizada.
                                        </div>
                                    )}
                                    <input
                                        type="password"
                                        placeholder="Nueva contraseña (mín. 6 caracteres)"
                                        value={newPassword}
                                        onChange={(e) => setNewPassword(e.target.value)}
                                        className="h-10 w-full rounded-xl border border-border bg-card px-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                                    />
                                    <input
                                        type="password"
                                        placeholder="Confirmar contraseña"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        className="h-10 w-full rounded-xl border border-border bg-card px-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                                    />
                                    <Button
                                        size="sm"
                                        onClick={handleSavePassword}
                                        disabled={newPassword.length < 6 || newPassword !== confirmPassword}
                                        className="h-9 disabled:opacity-40"
                                    >
                                        Guardar contraseña
                                    </Button>
                                </div>
                            )}
                        </div>

                    </div>
                </div>

                {/* Logout */}
                <button
                    onClick={onLogout}
                    className="flex w-full items-center justify-center gap-2 rounded-2xl border border-destructive/20 bg-destructive/5 px-6 py-4 text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors"
                >
                    <LogOut className="h-4 w-4" />
                    Cerrar sesión
                </button>

                <p className="text-center text-xs text-muted-foreground pb-4">PropinApp v1.0 · Todos los derechos reservados 2026</p>
            </main>
        </div>
    )
}
