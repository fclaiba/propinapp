"use client"

import { useState } from "react"
import { LandingPage } from "@/components/landing-page"
import { TipPayment } from "@/components/tip-payment"
import { WaiterDashboard } from "@/components/waiter-dashboard"
import { AuthLogin } from "@/components/auth-login"
import { WaiterProfile } from "@/components/waiter-profile"

type Page = "landing" | "tip" | "login" | "dashboard" | "profile"

export default function Home() {
  const [currentPage, setCurrentPage] = useState<Page>("landing")

  function navigate(page: string) {
    setCurrentPage(page as Page)
  }

  switch (currentPage) {
    case "tip":
      return <TipPayment onBack={() => navigate("landing")} />
    case "login":
      return <AuthLogin onBack={() => navigate("landing")} onSuccess={() => navigate("dashboard")} />
    case "dashboard":
      return <WaiterDashboard onBack={() => navigate("landing")} onProfile={() => navigate("profile")} />
    case "profile":
      return <WaiterProfile onBack={() => navigate("dashboard")} onLogout={() => navigate("landing")} />
    default:
      return <LandingPage onNavigate={navigate} />
  }
}
