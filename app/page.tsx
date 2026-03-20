import Link from "next/link"

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto flex min-h-screen max-w-6xl items-center px-6 py-16">
        <div className="grid w-full gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <section className="space-y-6">
            <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
              Showcase público
            </span>

            <div className="space-y-4">
              <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
                NPS Demo — Showcase público
              </h1>
              <p className="max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
                Uma edição pública, reduzida e anonimizada de um portal analítico
                de satisfação, preparada para demonstrar dashboard, comparativo
                entre unidades e participação com dados fictícios.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/portal/login"
                className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-slate-800"
              >
                Entrar no modo demonstração
              </Link>

              <Link
                href="/portal/dashboard"
                className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-100"
              >
                Ver dashboard
              </Link>
            </div>
          </section>

          <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="space-y-6">
              <div>
                <p className="text-sm font-medium text-slate-500">Módulos incluídos</p>
                <h2 className="mt-1 text-2xl font-semibold text-slate-900">
                  Escopo do showcase
                </h2>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-sm font-medium text-slate-500">Dashboard</p>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    KPIs, evolução mensal, ranking por unidade e comentários recentes.
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-sm font-medium text-slate-500">Comparativo</p>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    Comparação visual entre unidades com NPS, respostas e participação.
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:col-span-2">
                  <p className="text-sm font-medium text-slate-500">Participação</p>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    Distribuição mensal de respostas completas e incompletas em dados mockados.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}