"use client"

import { BarChart3, Building2, LineChart } from "lucide-react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"

export default function LoginPage() {
  const router = useRouter()

  function handleDemoLogin() {
    if (typeof window !== "undefined") {
      localStorage.setItem("demo-auth", "true")
    }

    router.push("/portal/dashboard")
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.25),_transparent_32%),radial-gradient(circle_at_bottom_right,_rgba(14,165,233,0.18),_transparent_28%)]" />
      <div className="relative mx-auto flex min-h-screen max-w-6xl items-center px-6 py-10">
        <div className="grid w-full gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <section className="flex flex-col justify-center text-white">
            <span className="mb-4 inline-flex w-fit rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium tracking-wide text-blue-100">
              Showcase público
            </span>

            <h1 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
              NPS Demo
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
              Edição demonstrativa de um portal analítico de satisfação, com
              dashboard executivo, comparativo entre unidades e visão de
              participação usando dados fictícios.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                <Building2 className="mb-3 h-5 w-5 text-blue-300" />
                <p className="text-sm font-medium text-white">Comparação por unidade</p>
                <p className="mt-1 text-sm text-slate-300">
                  Leitura rápida do desempenho das unidades fictícias.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                <BarChart3 className="mb-3 h-5 w-5 text-cyan-300" />
                <p className="text-sm font-medium text-white">Indicadores executivos</p>
                <p className="mt-1 text-sm text-slate-300">
                  KPIs consolidados e evolução do NPS em uma interface enxuta.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                <LineChart className="mb-3 h-5 w-5 text-emerald-300" />
                <p className="text-sm font-medium text-white">Participação</p>
                <p className="mt-1 text-sm text-slate-300">
                  Acompanhamento de respostas completas e incompletas no período.
                </p>
              </div>
            </div>
          </section>

          <section className="flex items-center justify-center">
            <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white p-7 shadow-2xl shadow-slate-950/40">
              <div className="space-y-2 text-center">
                <p className="text-sm font-medium text-blue-600">Acesso de demonstração</p>
                <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
                  Entrar no ambiente público
                </h2>
                <p className="text-sm leading-6 text-slate-500">
                  Esta versão não utiliza autenticação real, banco de dados nem
                  credenciais de acesso.
                </p>
              </div>

              <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-sm font-medium text-slate-800">O que está disponível</p>
                <div className="mt-3 space-y-2 text-sm text-slate-600">
                  <p>• Dashboard com indicadores principais</p>
                  <p>• Comparativo entre unidades fictícias</p>
                  <p>• Relatório de participação com dados mockados</p>
                </div>
              </div>

              <Button
                onClick={handleDemoLogin}
                className="mt-6 h-11 w-full cursor-pointer rounded-xl bg-slate-900 text-white hover:bg-slate-800"
              >
                Entrar em modo demonstração
              </Button>

              <p className="mt-4 text-center text-xs leading-5 text-slate-500">
                Nenhuma credencial é necessária nesta edição pública reduzida.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}