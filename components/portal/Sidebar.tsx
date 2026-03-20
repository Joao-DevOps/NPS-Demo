"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { BarChart3, LayoutDashboard, LineChart, Menu, X } from "lucide-react"

const items = [
  { title: "Dashboard", href: "/portal/dashboard", icon: LayoutDashboard },
  { title: "Comparativo", href: "/portal/comparativo", icon: BarChart3 },
  { title: "Participação", href: "/portal/participacao", icon: LineChart },
]

export function Sidebar() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  useEffect(() => {
    const original = document.body.style.overflow
    if (mobileOpen) document.body.style.overflow = "hidden"
    else document.body.style.overflow = original

    return () => {
      document.body.style.overflow = original
    }
  }, [mobileOpen])

  function SidebarContent() {
    return (
      <>
        <div className="mb-8">
          <div className="leading-tight">
            <h2 className="text-xl font-bold tracking-tight text-blue-600">
              NPS Demo
            </h2>
            <p className="text-sm text-slate-500">Showcase público</p>
          </div>
        </div>

        <nav className="space-y-2">
          {items.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${isActive
                  ? "bg-blue-50 text-blue-700"
                  : "text-slate-600 hover:bg-slate-100"
                  }`}
              >
                <item.icon className={`h-5 w-5 ${isActive ? "text-blue-700" : "text-blue-600"}`} />
                {item.title}
              </Link>
            )
          })}

          <div className="border-t pt-4">
            <Link
              href="/portal/login"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-100"
            >
              Voltar ao acesso demo
            </Link>
          </div>
        </nav>
      </>
    )
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        className="fixed left-4 top-4 z-50 inline-flex h-11 w-11 items-center justify-center rounded-xl border bg-white text-slate-700 shadow-sm transition hover:bg-slate-50 md:hidden"
        aria-label="Abrir menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-slate-900/40"
            aria-label="Fechar menu"
            onClick={() => setMobileOpen(false)}
          />

          <aside className="sidebar-scroll absolute left-0 top-0 flex h-full w-[86vw] max-w-80 flex-col overflow-y-auto border-r bg-white px-5 py-6 shadow-xl">
            <div className="mb-3 flex justify-end">
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border bg-white text-slate-700 hover:bg-slate-50"
                aria-label="Fechar menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <SidebarContent />
          </aside>
        </div>
      )}

      <aside className="sidebar-scroll sticky top-0 hidden h-screen w-72 flex-col overflow-y-auto overflow-x-hidden overscroll-contain border-r bg-white px-6 py-8 md:flex">
        <SidebarContent />
      </aside>
    </>
  )
}  