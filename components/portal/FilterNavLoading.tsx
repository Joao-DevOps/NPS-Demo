"use client"

import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from "react"
import { usePathname, useSearchParams } from "next/navigation"

type Ctx = {
  pending: boolean
  start: () => void
  stop: () => void
}

const FilterNavLoadingContext = createContext<Ctx | null>(null)

export function useFilterNavLoading() {
  const ctx = useContext(FilterNavLoadingContext)
  if (!ctx) {
    throw new Error("useFilterNavLoading must be used within <FilterNavLoadingProvider />")
  }
  return ctx
}

function GlobalSkeleton() {
  return (
    <div className="pointer-events-auto absolute inset-0 z-40">
      <div className="absolute inset-0 bg-slate-50/75 backdrop-blur-[2px]" />

      <div className="relative mx-auto max-w-6xl">
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8 rounded-2xl border bg-white p-6 shadow-sm">
              <div className="h-6 w-56 animate-pulse rounded-lg bg-slate-200" />
              <div className="mt-4 h-56 w-full animate-pulse rounded-2xl bg-slate-100" />
              <div className="mt-4 grid grid-cols-3 gap-3">
                <div className="h-10 animate-pulse rounded-xl bg-slate-100" />
                <div className="h-10 animate-pulse rounded-xl bg-slate-100" />
                <div className="h-10 animate-pulse rounded-xl bg-slate-100" />
              </div>
            </div>

            <div className="lg:col-span-4 rounded-2xl border bg-white p-6 shadow-sm">
              <div className="h-6 w-40 animate-pulse rounded-lg bg-slate-200" />
              <div className="mt-4 space-y-3">
                <div className="h-12 animate-pulse rounded-2xl bg-slate-100" />
                <div className="h-12 animate-pulse rounded-2xl bg-slate-100" />
                <div className="h-12 animate-pulse rounded-2xl bg-slate-100" />
                <div className="h-12 animate-pulse rounded-2xl bg-slate-100" />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <div className="h-6 w-48 animate-pulse rounded-lg bg-slate-200" />
            <div className="mt-4 space-y-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-10 animate-pulse rounded-xl bg-slate-100" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function FilterNavLoadingProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const [pending, setPending] = useState(false)
  const startedRef = useRef(false)

  const start = () => {
    startedRef.current = true
    setPending(true)
  }

  const stop = () => {
    startedRef.current = false
    setPending(false)
  }

  const sig = useMemo(() => `${pathname}?${searchParams.toString()}`, [pathname, searchParams])

  useEffect(() => {
    if (!startedRef.current) return

    const r1 = requestAnimationFrame(() => {
      const r2 = requestAnimationFrame(() => stop())
        ; (stop as any).__r2 = r2
    })
      ; (stop as any).__r1 = r1

    return () => {
      cancelAnimationFrame((stop as any).__r1)
      cancelAnimationFrame((stop as any).__r2)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sig])

  const value = useMemo<Ctx>(() => ({ pending, start, stop }), [pending])

  return (
    <FilterNavLoadingContext.Provider value={value}>
      {children}
      {pending ? <GlobalSkeleton /> : null}
    </FilterNavLoadingContext.Provider>
  )
}