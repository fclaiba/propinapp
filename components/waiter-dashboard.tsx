"use client"

import { useState } from "react"
import {
  ArrowLeft,
  ArrowUpRight,
  ArrowDownRight,
  TrendingUp,
  Wallet,
  Clock,
  Star,
  Bell,
  LogOut,
  Download,
  Filter,
  Calendar,
  QrCode,
  Share2,
  Check,
  Search,
  X,
  CreditCard,
  Smartphone,
  Building2,
  Banknote,
  Lock,
  CheckCheck,
  ChevronRight,
  User,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { PropinAppLogo } from "@/components/propinapp-logo"
import { cn } from "@/lib/utils"
import {
  Bar, BarChart, Line, LineChart, XAxis, YAxis,
  CartesianGrid, ResponsiveContainer, Area, AreaChart,
  PieChart, Pie, Cell,
} from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

// ─── MOCK DATA ───
const weeklyData = [
  { day: "Lun", propinas: 4200, cantidad: 8 },
  { day: "Mar", propinas: 3800, cantidad: 7 },
  { day: "Mie", propinas: 5100, cantidad: 10 },
  { day: "Jue", propinas: 4600, cantidad: 9 },
  { day: "Vie", propinas: 7800, cantidad: 15 },
  { day: "Sab", propinas: 9200, cantidad: 18 },
  { day: "Dom", propinas: 6400, cantidad: 12 },
]

const monthlyTrend = [
  { month: "Sep", total: 82000 },
  { month: "Oct", total: 95000 },
  { month: "Nov", total: 88000 },
  { month: "Dic", total: 112000 },
  { month: "Ene", total: 105000 },
  { month: "Feb", total: 124000 },
]

const hourlyDistribution = [
  { hora: "12h", propinas: 1200 }, { hora: "13h", propinas: 3400 },
  { hora: "14h", propinas: 2800 }, { hora: "15h", propinas: 1100 },
  { hora: "16h", propinas: 800 }, { hora: "17h", propinas: 600 },
  { hora: "18h", propinas: 900 }, { hora: "19h", propinas: 2200 },
  { hora: "20h", propinas: 4800 }, { hora: "21h", propinas: 6200 },
  { hora: "22h", propinas: 5400 }, { hora: "23h", propinas: 2800 },
]

const paymentMethodData = [
  { name: "Tarjeta", value: 45 },
  { name: "Billetera", value: 35 },
  { name: "Transfer.", value: 20 },
]
const PIE_COLORS = ["#0d9668", "#34d399", "#6ee7b7"]

const topTables = [
  { table: "Mesa 5", count: 18, total: 36000 },
  { table: "Mesa 12", count: 15, total: 28500 },
  { table: "Mesa 8", count: 12, total: 24000 },
  { table: "Mesa 3", count: 10, total: 18000 },
  { table: "Mesa 15", count: 8, total: 15000 },
]

const allTransactions = [
  { id: "TIP-0847", customer: "Mesa 12", amount: 2000, time: "Hace 5 min", rating: 5, method: "card" },
  { id: "TIP-0846", customer: "Mesa 7", amount: 1500, time: "Hace 22 min", rating: 4, method: "wallet" },
  { id: "TIP-0845", customer: "Mesa 3", amount: 3000, time: "Hace 45 min", rating: 5, method: "transfer" },
  { id: "TIP-0844", customer: "Mesa 15", amount: 1000, time: "Hace 1 h", rating: 3, method: "card" },
  { id: "TIP-0843", customer: "Mesa 9", amount: 2500, time: "Hace 1 h", rating: 5, method: "wallet" },
  { id: "TIP-0842", customer: "Mesa 1", amount: 1500, time: "Hace 2 h", rating: 4, method: "card" },
  { id: "TIP-0841", customer: "Mesa 22", amount: 5000, time: "Hace 2 h", rating: 5, method: "wallet" },
  { id: "TIP-0840", customer: "Mesa 6", amount: 800, time: "Hace 3 h", rating: 4, method: "transfer" },
]

const withdrawHistory = [
  { id: "RET-0012", amount: 50000, date: "28 Feb 2026", account: "•••• 9901" },
  { id: "RET-0011", amount: 35000, date: "14 Feb 2026", account: "•••• 9901" },
  { id: "RET-0010", amount: 42000, date: "31 Ene 2026", account: "•••• 9901" },
]

const notifications = [
  { id: 1, title: "Nueva propina recibida", desc: "+$2.000 de Mesa 12 · Tarjeta", time: "Hace 5 min", read: false },
  { id: 2, title: "Retiro procesado", desc: "$50.000 enviados a tu cuenta", time: "Hace 2 días", read: false },
  { id: 3, title: "Perfil verificado", desc: "Tu cuenta fue verificada con éxito", time: "Hace 1 semana", read: true },
  { id: 4, title: "Nueva propina recibida", desc: "+$3.000 de Mesa 5 · Billetera", time: "Hace 1 semana", read: true },
]

const METHOD_ICONS: Record<string, React.ElementType> = {
  card: CreditCard,
  wallet: Smartphone,
  transfer: Building2,
}

const METHOD_LABELS: Record<string, string> = {
  card: "Tarjeta",
  wallet: "Billetera",
  transfer: "Transferencia",
}

// ─── METRIC CARD ───
function MetricCard({ title, value, subtitle, trend, trendValue, icon: Icon }: {
  title: string; value: string; subtitle: string; trend: "up" | "down"; trendValue: string; icon: React.ElementType
}) {
  return (
    <Card className="border-border bg-card">
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Icon className="h-5 w-5" />
          </div>
          <div className={cn("flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium",
            trend === "up" ? "bg-primary/10 text-primary" : "bg-destructive/10 text-destructive")}>
            {trend === "up" ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
            {trendValue}
          </div>
        </div>
        <div className="mt-3">
          <p className="text-2xl font-bold tracking-tight text-foreground">{value}</p>
          <p className="text-xs text-muted-foreground">{title}</p>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">{subtitle}</p>
      </CardContent>
    </Card>
  )
}

// ─── QR SVG ───
function QRCode({ size = 200 }: { size?: number }) {
  return (
    <svg viewBox="0 0 200 200" width={size} height={size}>
      {([[10, 10], [130, 10], [10, 130]] as const).map(([x, y], i) => (
        <g key={i}>
          <rect x={x} y={y} width={60} height={60} rx={8} fill="currentColor" className="text-foreground" />
          <rect x={x + 8} y={y + 8} width={44} height={44} rx={4} fill="currentColor" className="text-card" />
          <rect x={x + 16} y={y + 16} width={28} height={28} rx={2} fill="currentColor" className="text-foreground" />
        </g>
      ))}
      <rect x={130} y={130} width={60} height={60} rx={8} fill="currentColor" className="text-foreground" />
      <rect x={138} y={138} width={44} height={44} rx={4} fill="currentColor" className="text-card" />
      <rect x={146} y={146} width={14} height={14} rx={2} fill="currentColor" className="text-foreground" />
      <rect x={162} y={146} width={14} height={14} rx={2} fill="currentColor" className="text-foreground" />
      <rect x={146} y={162} width={14} height={14} rx={2} fill="currentColor" className="text-foreground" />
      {[80, 82, 86, 90, 94, 100, 106, 110, 114, 118, 82, 90, 98, 106, 80, 88, 96, 104, 112, 84, 92, 100, 108, 116, 86, 94, 102, 110, 118].map((x, i) => {
        const y = 80 + Math.floor(i / 9) * 6
        return i % 3 !== 0 ? null : <rect key={i} x={x} y={y} width={4} height={4} rx={1} fill="currentColor" className="text-foreground" />
      })}
      <rect x={82} y={82} width={36} height={36} rx={6} fill="currentColor" className="text-card" />
      <rect x={84} y={84} width={32} height={32} rx={4} fill="currentColor" className="text-primary" />
      <text x={100} y={105} textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">P</text>
    </svg>
  )
}

// ─── MAIN COMPONENT ───
export function WaiterDashboard({ onBack, onProfile }: { onBack: () => void; onProfile: () => void }) {
  const [activeTab, setActiveTab] = useState("resumen")
  const [activePeriod, setActivePeriod] = useState("semana")
  const [showNotifications, setShowNotifications] = useState(false)
  const [readNotifications, setReadNotifications] = useState<number[]>([])
  const [txFilter, setTxFilter] = useState<"all" | "card" | "wallet" | "transfer">("all")
  const [txSearch, setTxSearch] = useState("")
  const [sharedQR, setSharedQR] = useState(false)
  const [downloadedQR, setDownloadedQR] = useState(false)

  // Withdraw flow
  const [withdrawView, setWithdrawView] = useState<"list" | "form" | "processing" | "success">("list")
  const [withdrawAmount, setWithdrawAmount] = useState("")
  const [withdrawAccount, setWithdrawAccount] = useState("saved")
  const [withdrawRef] = useState(`RET-${String(Math.floor(Math.random() * 9000) + 1000)}`)

  const TEAL = "#0d9668"
  const TEAL_LIGHT = "#34d399"
  const AVAILABLE = 124300

  const unreadCount = notifications.filter(n => !readNotifications.includes(n.id) && !n.read).length

  const filteredTx = allTransactions.filter(tx => {
    const matchesMethod = txFilter === "all" || tx.method === txFilter
    const matchesSearch = tx.id.toLowerCase().includes(txSearch.toLowerCase()) ||
      tx.customer.toLowerCase().includes(txSearch.toLowerCase())
    return matchesMethod && matchesSearch
  })

  function handleWithdraw() {
    const amt = parseInt(withdrawAmount)
    if (!amt || amt <= 0 || amt > AVAILABLE) return
    setWithdrawView("processing")
    setTimeout(() => setWithdrawView("success"), 2500)
  }

  function handleQRShare() {
    if (navigator.share) {
      navigator.share({ title: "Mi QR de PropinApp", text: "Dejame tu propina con este código QR", url: "https://propinapp.ar/mozo/martin-lopez" })
    } else {
      setSharedQR(true)
      setTimeout(() => setSharedQR(false), 2000)
    }
  }

  return (
    <div className="min-h-screen bg-background">

      {/* Notification overlay */}
      {showNotifications && (
        <div className="fixed inset-0 z-50 flex items-start justify-end">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowNotifications(false)} />
          <div className="relative z-10 m-4 mt-16 w-full max-w-sm rounded-2xl border border-border bg-card shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-border">
              <h3 className="font-semibold text-foreground">Notificaciones</h3>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setReadNotifications(notifications.map(n => n.id))}
                  className="text-xs text-primary hover:underline"
                >
                  Marcar todas leídas
                </button>
                <button onClick={() => setShowNotifications(false)} className="text-muted-foreground hover:text-foreground">
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="divide-y divide-border">
              {notifications.map((n) => {
                const isRead = readNotifications.includes(n.id) || n.read
                return (
                  <button
                    key={n.id}
                    onClick={() => setReadNotifications(prev => [...prev, n.id])}
                    className={cn("flex w-full items-start gap-3 px-5 py-4 text-left transition-colors hover:bg-secondary/40", !isRead && "bg-primary/5")}
                  >
                    {!isRead && <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" />}
                    {isRead && <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-transparent" />}
                    <div className="flex-1 min-w-0">
                      <p className={cn("text-sm", !isRead ? "font-semibold text-foreground" : "font-medium text-muted-foreground")}>{n.title}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{n.desc}</p>
                      <p className="text-xs text-muted-foreground/60 mt-1">{n.time}</p>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              aria-label="Volver"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <PropinAppLogo size="sm" />
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowNotifications(true)}
              className="relative flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              aria-label="Notificaciones"
            >
              <Bell className="h-5 w-5" />
              {unreadCount > 0 && (
                <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                  {unreadCount}
                </span>
              )}
            </button>
            <button
              onClick={onProfile}
              className="hidden md:flex items-center gap-3 rounded-xl border border-border bg-card/50 px-3 py-1.5 hover:border-primary/30 transition-colors"
            >
              <div className="text-right">
                <p className="text-sm font-medium text-foreground">Martin Lopez</p>
                <p className="text-xs text-muted-foreground">La Parrilla del Centro</p>
              </div>
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                ML
              </div>
            </button>
            <button
              onClick={onProfile}
              className="flex md:hidden h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground"
            >
              ML
            </button>
            <button
              onClick={onBack}
              className="hidden md:flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              aria-label="Cerrar sesión"
            >
              <LogOut className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 md:px-6 md:py-8">

        {/* Welcome */}
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">Hola, Martin 👋</h1>
            <p className="mt-1 text-muted-foreground">Resumen de tus propinas del turno actual y el historial reciente.</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="gap-2">
              <Calendar className="h-4 w-4" />
              Febrero 2026
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="gap-2"
              onClick={() => alert("Generando reporte CSV... (simulación)")}
            >
              <Download className="h-4 w-4" />
              Exportar
            </Button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <MetricCard title="Propinas del turno" value="$11.500" subtitle="Hoy, desde las 11:00" trend="up" trendValue="+18%" icon={Wallet} />
          <MetricCard title="Propina promedio" value="$1.916" subtitle="6 propinas recibidas" trend="up" trendValue="+5%" icon={TrendingUp} />
          <MetricCard title="Calificación promedio" value="4.7 ★" subtitle="Basada en 6 reseñas" trend="up" trendValue="+0.2" icon={Star} />
          <MetricCard title="Saldo disponible" value="$124.300" subtitle="Disponible para retiro" trend="up" trendValue="+12%" icon={Clock} />
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-6 bg-secondary flex-wrap h-auto gap-1">
            <TabsTrigger value="resumen">Resumen</TabsTrigger>
            <TabsTrigger value="transacciones">Transacciones</TabsTrigger>
            <TabsTrigger value="analisis">Análisis</TabsTrigger>
            <TabsTrigger value="qr">Mi QR</TabsTrigger>
            <TabsTrigger value="retiro">Retiro</TabsTrigger>
          </TabsList>

          {/* ─── RESUMEN ─── */}
          <TabsContent value="resumen" className="mt-0">
            <div className="grid gap-6 lg:grid-cols-5">
              <Card className="border-border bg-card lg:col-span-3">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-base font-semibold text-foreground">Propinas de la semana</CardTitle>
                  <div className="flex items-center gap-1 rounded-lg bg-secondary p-0.5">
                    {["semana", "mes"].map((period) => (
                      <button key={period} onClick={() => setActivePeriod(period)}
                        className={cn("rounded-md px-3 py-1 text-xs font-medium transition-all",
                          activePeriod === period ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground")}>
                        {period === "semana" ? "Semana" : "Mes"}
                      </button>
                    ))}
                  </div>
                </CardHeader>
                <CardContent className="pt-2">
                  <ChartContainer config={{ propinas: { label: "Propinas", color: TEAL }, total: { label: "Total", color: TEAL } }} className="h-[280px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      {activePeriod === "semana" ? (
                        <BarChart data={weeklyData} barCategoryGap="20%">
                          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                          <XAxis dataKey="day" tick={{ fill: "var(--color-muted-foreground)", fontSize: 12 }} axisLine={false} tickLine={false} />
                          <YAxis tick={{ fill: "var(--color-muted-foreground)", fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}K`} />
                          <ChartTooltip content={<ChartTooltipContent />} />
                          <Bar dataKey="propinas" fill={TEAL} radius={[6, 6, 0, 0]} />
                        </BarChart>
                      ) : (
                        <AreaChart data={monthlyTrend}>
                          <defs>
                            <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor={TEAL} stopOpacity={0.3} />
                              <stop offset="100%" stopColor={TEAL} stopOpacity={0} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                          <XAxis dataKey="month" tick={{ fill: "var(--color-muted-foreground)", fontSize: 12 }} axisLine={false} tickLine={false} />
                          <YAxis tick={{ fill: "var(--color-muted-foreground)", fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}K`} />
                          <ChartTooltip content={<ChartTooltipContent />} />
                          <Area type="monotone" dataKey="total" stroke={TEAL} fill="url(#grad)" strokeWidth={2} />
                        </AreaChart>
                      )}
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>

              <Card className="border-border bg-card lg:col-span-2">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-base font-semibold text-foreground">Últimas propinas</CardTitle>
                  <button onClick={() => setActiveTab("transacciones")} className="text-xs font-medium text-primary hover:underline">Ver todas</button>
                </CardHeader>
                <CardContent className="pt-2">
                  <div className="flex flex-col gap-2">
                    {allTransactions.slice(0, 5).map((tx) => {
                      const Icon = METHOD_ICONS[tx.method]
                      return (
                        <div key={tx.id} className="flex items-center justify-between rounded-xl border border-border bg-secondary/30 px-3 py-2.5">
                          <div className="flex items-center gap-2.5">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                              <Icon className="h-4 w-4 text-primary" />
                            </div>
                            <div>
                              <span className="text-sm font-medium text-foreground">{tx.customer}</span>
                              <p className="text-xs text-muted-foreground">{tx.time}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="flex">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <Star key={i} className={cn("h-3 w-3", i < tx.rating ? "fill-primary text-primary" : "text-muted-foreground/20")} />
                              ))}
                            </div>
                            <span className="text-sm font-semibold text-primary">+${tx.amount.toLocaleString("es-AR")}</span>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* ─── TRANSACCIONES ─── */}
          <TabsContent value="transacciones" className="mt-0">
            <Card className="border-border bg-card">
              <CardHeader className="flex flex-col gap-4 pb-4">
                <div className="flex flex-row items-center justify-between">
                  <CardTitle className="text-base font-semibold text-foreground">Historial de transacciones</CardTitle>
                  <Button variant="outline" size="sm" className="gap-2" onClick={() => alert("Generando CSV... (simulación)")}>
                    <Download className="h-4 w-4" /> Exportar
                  </Button>
                </div>
                {/* Filters */}
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="Buscar por referencia o mesa..."
                      value={txSearch}
                      onChange={(e) => setTxSearch(e.target.value)}
                      className="h-9 w-full rounded-xl border border-border bg-card pl-9 pr-4 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none"
                    />
                    {txSearch && (
                      <button onClick={() => setTxSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                        <X className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                  <div className="flex items-center gap-1 rounded-xl border border-border bg-secondary p-1">
                    {(["all", "card", "wallet", "transfer"] as const).map((f) => (
                      <button key={f} onClick={() => setTxFilter(f)}
                        className={cn("rounded-lg px-3 py-1 text-xs font-medium transition-all",
                          txFilter === f ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground")}>
                        {f === "all" ? "Todos" : METHOD_LABELS[f]}
                      </button>
                    ))}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="hidden rounded-lg bg-secondary px-4 py-2.5 text-xs font-medium text-muted-foreground md:grid md:grid-cols-5 mb-1">
                  <span>Referencia</span><span>Mesa</span><span className="text-center">Calificación</span>
                  <span className="text-right">Monto</span><span className="text-right">Método</span>
                </div>
                <div className="flex flex-col">
                  {filteredTx.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
                      <Search className="h-8 w-8 mb-2 opacity-40" />
                      <p className="text-sm">Sin resultados para tu búsqueda</p>
                    </div>
                  ) : filteredTx.map((tx) => {
                    const Icon = METHOD_ICONS[tx.method]
                    return (
                      <div key={tx.id} className="grid items-center gap-2 border-b border-border px-4 py-3 last:border-0 md:grid-cols-5">
                        <span className="font-mono text-sm text-foreground">{tx.id}</span>
                        <span className="text-sm text-foreground">{tx.customer}</span>
                        <div className="flex items-center gap-0.5 md:justify-center">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} className={cn("h-3.5 w-3.5", i < tx.rating ? "fill-primary text-primary" : "text-muted-foreground/20")} />
                          ))}
                        </div>
                        <span className="text-right text-sm font-semibold text-primary">+${tx.amount.toLocaleString("es-AR")}</span>
                        <div className="flex items-center justify-end gap-1.5">
                          <Icon className="h-3.5 w-3.5 text-muted-foreground" />
                          <span className="text-xs text-muted-foreground">{METHOD_LABELS[tx.method]}</span>
                        </div>
                      </div>
                    )
                  })}
                </div>
                <p className="mt-3 text-xs text-center text-muted-foreground">
                  Mostrando {filteredTx.length} de {allTransactions.length} transacciones
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          {/* ─── ANÁLISIS ─── */}
          <TabsContent value="analisis" className="mt-0">
            <div className="grid gap-6 lg:grid-cols-2">
              <Card className="border-border bg-card">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base font-semibold text-foreground">Tendencia mensual</CardTitle>
                </CardHeader>
                <CardContent className="pt-2">
                  <ChartContainer config={{ total: { label: "Total", color: TEAL } }} className="h-[240px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={monthlyTrend}>
                        <defs>
                          <linearGradient id="tealGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor={TEAL} stopOpacity={0.3} />
                            <stop offset="100%" stopColor={TEAL} stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                        <XAxis dataKey="month" tick={{ fill: "var(--color-muted-foreground)", fontSize: 12 }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fill: "var(--color-muted-foreground)", fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}K`} />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Area type="monotone" dataKey="total" stroke={TEAL} fill="url(#tealGrad)" strokeWidth={2} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>

              <Card className="border-border bg-card">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base font-semibold text-foreground">Distribución por método</CardTitle>
                </CardHeader>
                <CardContent className="pt-2 flex items-center gap-6">
                  <div className="h-[240px] flex-1">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={paymentMethodData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={4} dataKey="value">
                          {paymentMethodData.map((_, i) => (
                            <Cell key={i} fill={PIE_COLORS[i]} />
                          ))}
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex flex-col gap-3 shrink-0">
                    {paymentMethodData.map((d, i) => (
                      <div key={d.name} className="flex items-center gap-2">
                        <div className="h-3 w-3 rounded-full" style={{ backgroundColor: PIE_COLORS[i] }} />
                        <span className="text-sm text-muted-foreground">{d.name}</span>
                        <span className="ml-auto text-sm font-semibold text-foreground">{d.value}%</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border bg-card">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base font-semibold text-foreground">Distribución por horario</CardTitle>
                </CardHeader>
                <CardContent className="pt-2">
                  <ChartContainer config={{ propinas: { label: "Propinas", color: TEAL_LIGHT } }} className="h-[240px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={hourlyDistribution}>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                        <XAxis dataKey="hora" tick={{ fill: "var(--color-muted-foreground)", fontSize: 11 }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fill: "var(--color-muted-foreground)", fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(1)}K`} />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Line type="monotone" dataKey="propinas" stroke={TEAL_LIGHT} strokeWidth={2.5} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>

              <Card className="border-border bg-card">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base font-semibold text-foreground">Top 5 mesas</CardTitle>
                </CardHeader>
                <CardContent className="pt-2">
                  <div className="flex flex-col gap-2">
                    {topTables.map((t, i) => (
                      <div key={t.table} className="flex items-center gap-3">
                        <span className="text-sm font-bold text-muted-foreground w-4">{i + 1}</span>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-sm font-medium text-foreground">{t.table}</span>
                            <span className="text-sm font-semibold text-primary">${t.total.toLocaleString("es-AR")}</span>
                          </div>
                          <div className="h-1.5 w-full rounded-full bg-secondary overflow-hidden">
                            <div className="h-full rounded-full bg-primary" style={{ width: `${(t.total / topTables[0].total) * 100}%` }} />
                          </div>
                          <p className="text-xs text-muted-foreground mt-0.5">{t.count} propinas</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border bg-card lg:col-span-2">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base font-semibold text-foreground">Resumen de rendimiento</CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {[
                      { label: "Total del mes", value: "$124.300", badge: "+18% vs. mes anterior" },
                      { label: "Propinas recibidas", value: "247", badge: "+12 vs. mes anterior" },
                      { label: "Mejor día", value: "Sábado", sub: "Promedio de $9.200 por turno" },
                      { label: "Mejor horario", value: "21:00", sub: "Pico de propinas a las 21 h" },
                    ].map((s) => (
                      <div key={s.label} className="rounded-xl border border-border bg-secondary/30 p-4">
                        <p className="text-sm text-muted-foreground">{s.label}</p>
                        <p className="mt-1 text-2xl font-bold text-foreground">{s.value}</p>
                        {s.badge && (
                          <Badge variant="secondary" className="mt-2 bg-primary/10 text-primary">
                            <ArrowUpRight className="mr-1 h-3 w-3" />{s.badge}
                          </Badge>
                        )}
                        {s.sub && <p className="mt-2 text-xs text-muted-foreground">{s.sub}</p>}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* ─── MI QR ─── */}
          <TabsContent value="qr" className="mt-0">
            <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
              <Card className="border-border bg-card">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base font-semibold text-foreground">Tu código QR personal</CardTitle>
                </CardHeader>
                <CardContent className="pt-4 flex flex-col items-center gap-6">
                  {/* QR */}
                  <div className="rounded-2xl border-2 border-border bg-background p-5 shadow-inner">
                    <QRCode size={220} />
                  </div>
                  <div className="text-center">
                    <p className="font-semibold text-foreground">Martin Lopez</p>
                    <p className="text-sm text-muted-foreground">Mozo · La Parrilla del Centro · Mesa 12</p>
                    <p className="mt-1 text-xs font-mono text-muted-foreground/60">propinapp.ar/mozo/martin-lopez</p>
                  </div>
                  <div className="flex w-full gap-3">
                    <Button
                      variant="outline"
                      className="flex-1 gap-2"
                      onClick={() => { setDownloadedQR(true); setTimeout(() => setDownloadedQR(false), 2000) }}
                    >
                      {downloadedQR ? <CheckCheck className="h-4 w-4 text-primary" /> : <Download className="h-4 w-4" />}
                      {downloadedQR ? "Descargado" : "Descargar"}
                    </Button>
                    <Button className="flex-1 gap-2" onClick={handleQRShare}>
                      {sharedQR ? <CheckCheck className="h-4 w-4" /> : <Share2 className="h-4 w-4" />}
                      {sharedQR ? "¡Copiado!" : "Compartir"}
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <div className="flex flex-col gap-4">
                <Card className="border-border bg-card">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base font-semibold text-foreground">¿Cómo usar tu QR?</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-2">
                    <ol className="flex flex-col gap-4">
                      {[
                        { n: "1", title: "Imprimilo o mostralo en tu celular", desc: "Pegá el QR en tu mesa, delantal o presentalo en tu pantalla." },
                        { n: "2", title: "El cliente lo escanea", desc: "Sin descargar ninguna app. Solo con la cámara del celular." },
                        { n: "3", title: "Elige el monto y método de pago", desc: "Tarjeta, billetera virtual o transferencia bancaria." },
                        { n: "4", title: "¡Listo! Recibís la propina al instante", desc: "Te notificamos y el saldo queda disponible para retiro." },
                      ].map((step) => (
                        <li key={step.n} className="flex gap-4">
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                            {step.n}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-foreground">{step.title}</p>
                            <p className="text-sm text-muted-foreground">{step.desc}</p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </CardContent>
                </Card>

                <div className="rounded-2xl border border-primary/20 bg-primary/5 p-5 flex items-start gap-3">
                  <QrCode className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-foreground">Tu QR es único e intransferible</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Cada propina se acredita directamente en tu cuenta. Nadie más puede recibir pagos con tu código.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* ─── RETIRO ─── */}
          <TabsContent value="retiro" className="mt-0">

            {/* Processing */}
            {withdrawView === "processing" && (
              <div className="flex flex-col items-center justify-center py-20 gap-4">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                  <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary/20 border-t-primary" />
                </div>
                <p className="text-lg font-bold text-foreground">Procesando retiro...</p>
                <p className="text-sm text-muted-foreground">Enviando ${parseInt(withdrawAmount).toLocaleString("es-AR")} a tu cuenta</p>
              </div>
            )}

            {/* Success */}
            {withdrawView === "success" && (
              <div className="flex flex-col items-center justify-center py-12 gap-6 max-w-md mx-auto text-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 ring-8 ring-primary/5">
                  <Check className="h-10 w-10 text-primary" strokeWidth={2.5} />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-foreground">¡Retiro iniciado!</h2>
                  <p className="mt-2 text-muted-foreground">Tu retiro fue procesado con éxito.</p>
                </div>
                <div className="w-full rounded-2xl border border-border bg-card overflow-hidden">
                  <div className="bg-primary/5 px-5 py-3 border-b border-border">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Comprobante de retiro</p>
                  </div>
                  <div className="p-5 flex flex-col gap-3">
                    {[
                      { label: "Monto", value: `$${parseInt(withdrawAmount).toLocaleString("es-AR")}`, bold: true },
                      { label: "Cuenta destino", value: withdrawAccount === "saved" ? "CBU •••• 9901" : "Nueva cuenta", mono: true },
                      { label: "Referencia", value: withdrawRef, mono: true },
                      { label: "Fecha", value: new Date().toLocaleDateString("es-AR", { day: "2-digit", month: "long", year: "numeric" }) },
                      { label: "Tiempo de acreditación", value: "24–72 horas hábiles" },
                      { label: "Estado", value: "En proceso", green: true },
                    ].map(({ label, value, bold, mono, green }) => (
                      <div key={label} className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">{label}</span>
                        <span className={cn("text-right", bold && "text-lg font-bold text-foreground", mono && "font-mono text-foreground", green && "font-semibold text-primary", !bold && !mono && !green && "text-foreground")}>{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <Button className="w-full" onClick={() => { setWithdrawView("list"); setWithdrawAmount(""); }}>
                  Volver a Retiro
                </Button>
              </div>
            )}

            {/* Form */}
            {withdrawView === "form" && (
              <div className="max-w-md mx-auto">
                <div className="flex items-center gap-3 mb-6">
                  <button onClick={() => setWithdrawView("list")} className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors">
                    <ArrowLeft className="h-5 w-5" />
                  </button>
                  <h2 className="text-lg font-semibold text-foreground">Retirar fondos</h2>
                </div>

                <div className="flex flex-col gap-5">
                  <div className="rounded-2xl border border-primary/20 bg-primary/5 p-5 text-center">
                    <p className="text-sm text-muted-foreground">Saldo disponible</p>
                    <p className="text-3xl font-bold text-primary mt-1">$124.300</p>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-foreground">Monto a retirar</label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-bold text-muted-foreground">$</span>
                      <input
                        type="number"
                        placeholder="0"
                        value={withdrawAmount}
                        onChange={(e) => setWithdrawAmount(e.target.value)}
                        max={AVAILABLE}
                        className="h-14 w-full rounded-xl border border-border bg-card pl-9 pr-4 text-xl font-bold text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                      />
                    </div>
                    <div className="mt-2 flex gap-2">
                      {[25000, 50000, 100000].map(amt => (
                        <button key={amt} onClick={() => setWithdrawAmount(String(Math.min(amt, AVAILABLE)))}
                          className="rounded-lg border border-border bg-secondary px-3 py-1.5 text-xs font-medium text-muted-foreground hover:border-primary/30 hover:text-foreground transition-colors">
                          ${(amt / 1000).toFixed(0)}K
                        </button>
                      ))}
                      <button onClick={() => setWithdrawAmount(String(AVAILABLE))}
                        className="rounded-lg border border-border bg-secondary px-3 py-1.5 text-xs font-medium text-muted-foreground hover:border-primary/30 hover:text-foreground transition-colors">
                        Todo
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="mb-3 block text-sm font-medium text-foreground">Cuenta destino</label>
                    <div className="flex flex-col gap-2">
                      {[
                        { id: "saved", label: "Banco Nación · CBU •••• 9901", sub: "Cuenta guardada" },
                        { id: "new", label: "Añadir nueva cuenta", sub: "CBU o alias bancario" },
                      ].map((acc) => (
                        <button key={acc.id} onClick={() => setWithdrawAccount(acc.id)}
                          className={cn("flex items-center gap-4 rounded-xl border p-4 text-left transition-all",
                            withdrawAccount === acc.id ? "border-primary bg-primary/5" : "border-border bg-card hover:border-primary/30")}>
                          <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
                            withdrawAccount === acc.id ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground")}>
                            <Banknote className="h-5 w-5" />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-foreground">{acc.label}</p>
                            <p className="text-xs text-muted-foreground">{acc.sub}</p>
                          </div>
                          <div className={cn("h-5 w-5 rounded-full border-2 flex items-center justify-center",
                            withdrawAccount === acc.id ? "border-primary bg-primary" : "border-border")}>
                            {withdrawAccount === acc.id && <Check className="h-3 w-3 text-primary-foreground" strokeWidth={3} />}
                          </div>
                        </button>
                      ))}
                    </div>
                    {withdrawAccount === "new" && (
                      <input type="text" placeholder="Ingresá CBU o alias bancario"
                        className="mt-3 h-12 w-full rounded-xl border border-border bg-card px-4 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20" />
                    )}
                  </div>

                  <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 flex items-start gap-3">
                    <Lock className="h-4 w-4 shrink-0 text-amber-500 mt-0.5" />
                    <p className="text-sm text-muted-foreground">
                      Los retiros se acreditan en <span className="font-medium text-foreground">24 a 72 horas hábiles</span>. Sin costo para montos mayores a $10.000.
                    </p>
                  </div>

                  <Button
                    onClick={handleWithdraw}
                    disabled={!withdrawAmount || parseInt(withdrawAmount) <= 0 || parseInt(withdrawAmount) > AVAILABLE}
                    className="w-full h-14 text-base font-semibold disabled:opacity-40"
                  >
                    Confirmar retiro{withdrawAmount && parseInt(withdrawAmount) > 0 ? ` de $${parseInt(withdrawAmount).toLocaleString("es-AR")}` : ""}
                  </Button>
                </div>
              </div>
            )}

            {/* List */}
            {withdrawView === "list" && (
              <div className="grid gap-6 lg:grid-cols-5">
                <div className="lg:col-span-2 flex flex-col gap-4">
                  <Card className="border-primary/20 bg-primary/5">
                    <CardContent className="p-6 text-center">
                      <p className="text-sm text-muted-foreground">Saldo disponible</p>
                      <p className="mt-2 text-4xl font-bold text-primary">$124.300</p>
                      <p className="mt-1 text-xs text-muted-foreground">Actualizado hace 2 min</p>
                      <Button className="mt-6 w-full gap-2" onClick={() => setWithdrawView("form")}>
                        <Banknote className="h-4 w-4" />
                        Retirar fondos
                      </Button>
                    </CardContent>
                  </Card>

                  <div className="rounded-2xl border border-border bg-card p-5">
                    <h4 className="text-sm font-semibold text-foreground mb-1">Comisiones</h4>
                    <div className="flex flex-col gap-2 mt-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Retiro &gt; $10.000</span>
                        <span className="font-medium text-primary">Gratis</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Retiro &lt; $10.000</span>
                        <span className="font-medium text-foreground">$250</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Acreditación</span>
                        <span className="font-medium text-foreground">24–72 hs</span>
                      </div>
                    </div>
                  </div>
                </div>

                <Card className="border-border bg-card lg:col-span-3">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base font-semibold text-foreground">Historial de retiros</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-2">
                    <div className="flex flex-col divide-y divide-border">
                      {withdrawHistory.map((w) => (
                        <div key={w.id} className="flex items-center justify-between py-4 first:pt-0 last:pb-0">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                              <Banknote className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                              <p className="text-sm font-medium text-foreground">${w.amount.toLocaleString("es-AR")}</p>
                              <p className="text-xs text-muted-foreground">{w.date} · {w.account}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs text-muted-foreground">{w.id}</span>
                            <div className="flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5">
                              <Check className="h-3 w-3 text-primary" />
                              <span className="text-xs font-medium text-primary">Acreditado</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
