import {
  dashboardComentarios,
  dashboardEvolucao,
  dashboardKpi,
  dashboardRanking,
} from "@/lib/mock-data"
import {
  MotionItem,
  MotionPage,
  MotionStagger,
  AnimatedBar,
  AnimatedNumber,
} from "@/components/motion/MotionPage"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

function getNpsTone(nps: number) {
  if (nps >= 75) {
    return {
      label: "Excelente",
      className: "border-emerald-200 bg-emerald-50 text-emerald-700",
    }
  }

  if (nps >= 50) {
    return {
      label: "Saudável",
      className: "border-blue-200 bg-blue-50 text-blue-700",
    }
  }

  return {
    label: "Atenção",
    className: "border-amber-200 bg-amber-50 text-amber-700",
  }
}

export default function DashboardPage() {
  const tone = getNpsTone(dashboardKpi.nps)
  const maxNps = Math.max(...dashboardEvolucao.map((item) => item.nps), 1)

  return (
    <MotionPage className="space-y-8">
      <MotionItem>
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="bg-[linear-gradient(135deg,#0f172a_0%,#1d4ed8_100%)] px-6 py-8 text-white sm:px-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl space-y-3">
                <Badge className="border-white/15 bg-white/10 text-white hover:bg-white/10">
                  Visão executiva
                </Badge>
                <div>
                  <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                    Dashboard
                  </h1>
                  <p className="mt-2 text-sm leading-6 text-blue-100 sm:text-base">
                    Painel demonstrativo com indicadores consolidados, evolução
                    do NPS e leitura resumida do desempenho por unidade.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/10 px-5 py-4 backdrop-blur-sm">
                <p className="text-xs uppercase tracking-[0.18em] text-blue-100">
                  NPS atual
                </p>
                <div className="mt-2 flex items-end gap-3">
                  <AnimatedNumber
                    value={dashboardKpi.nps}
                    className="text-4xl font-semibold text-white"
                  />
                  <span className="pb-1 text-sm text-blue-100">{tone.label}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </MotionItem>

      <MotionStagger>
        <div className="grid auto-rows-fr gap-4 md:grid-cols-2 xl:grid-cols-4">
          <MotionItem className="h-full">
            <Card className="h-full rounded-2xl border-slate-200">
              <CardHeader className="pb-2">
                <CardDescription>NPS consolidado</CardDescription>
                <CardTitle className="text-base font-semibold text-slate-800">
                  Índice geral
                </CardTitle>
              </CardHeader>
              <CardContent className="flex h-full flex-col justify-between">
                <div className="flex items-end justify-between">
                  <AnimatedNumber
                    value={dashboardKpi.nps}
                    className="text-4xl font-bold tracking-tight text-slate-900"
                  />
                  <Badge className={tone.className}>{tone.label}</Badge>
                </div>
                <p className="mt-3 text-sm text-slate-500">
                  Base simulada para demonstração pública.
                </p>
              </CardContent>
            </Card>
          </MotionItem>

          <MotionItem className="h-full">
            <Card className="h-full rounded-2xl border-slate-200">
              <CardHeader className="pb-2">
                <CardDescription>Volume monitorado</CardDescription>
                <CardTitle className="text-base font-semibold text-slate-800">
                  Total de respostas
                </CardTitle>
              </CardHeader>
              <CardContent className="flex h-full flex-col justify-between">
                <AnimatedNumber
                  value={dashboardKpi.totalRespostas}
                  className="text-4xl font-bold tracking-tight text-slate-900"
                />
                <p className="mt-3 text-sm text-slate-500">
                  Respostas consideradas no recorte exibido.
                </p>
              </CardContent>
            </Card>
          </MotionItem>

          <MotionItem className="h-full">
            <Card className="h-full rounded-2xl border-slate-200">
              <CardHeader className="pb-2">
                <CardDescription>Perfil das respostas</CardDescription>
                <CardTitle className="text-base font-semibold text-slate-800">
                  Promotores
                </CardTitle>
              </CardHeader>
              <CardContent className="flex h-full flex-col justify-between">
                <div className="flex items-end gap-1">
                  <AnimatedNumber
                    value={dashboardKpi.promotores}
                    className="text-4xl font-bold tracking-tight text-emerald-600"
                  />
                  <span className="pb-1 text-base font-semibold text-emerald-600">
                    %
                  </span>
                </div>
                <p className="mt-3 text-sm text-slate-500">
                  Participação estimada de avaliações positivas.
                </p>
              </CardContent>
            </Card>
          </MotionItem>

          <MotionItem className="h-full">
            <Card className="h-full rounded-2xl border-slate-200">
              <CardHeader className="pb-2">
                <CardDescription>Pontos de atenção</CardDescription>
                <CardTitle className="text-base font-semibold text-slate-800">
                  Detratores
                </CardTitle>
              </CardHeader>
              <CardContent className="flex h-full flex-col justify-between">
                <div className="flex items-end gap-1">
                  <AnimatedNumber
                    value={dashboardKpi.detratores}
                    className="text-4xl font-bold tracking-tight text-rose-600"
                  />
                  <span className="pb-1 text-base font-semibold text-rose-600">
                    %
                  </span>
                </div>
                <p className="mt-3 text-sm text-slate-500">
                  Sinaliza a fatia de avaliações com maior risco.
                </p>
              </CardContent>
            </Card>
          </MotionItem>
        </div>
      </MotionStagger>

      <div className="grid auto-rows-fr gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <MotionItem className="h-full">
          <Card className="h-full rounded-2xl border-slate-200">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-slate-900">
                Evolução do NPS
              </CardTitle>
              <CardDescription>
                Histórico demonstrativo por período recente.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {dashboardEvolucao.map((item) => (
                <div key={item.mes} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-700">{item.mes}</span>
                    <span className="text-slate-500">{item.nps} pts</span>
                  </div>
                  <div className="h-3 rounded-full bg-slate-100">
                    <AnimatedBar
                      percent={(item.nps / maxNps) * 100}
                      className="h-3 rounded-full bg-blue-600"
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </MotionItem>

        <MotionItem className="h-full">
          <Card className="h-full rounded-2xl border-slate-200">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-slate-900">
                Distribuição do resultado
              </CardTitle>
              <CardDescription>
                Visão percentual da base de respostas simulada.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                {
                  label: "Promotores",
                  value: dashboardKpi.promotores,
                  barClass: "bg-emerald-500",
                  textClass: "text-emerald-700",
                },
                {
                  label: "Neutros",
                  value: dashboardKpi.neutros,
                  barClass: "bg-amber-400",
                  textClass: "text-amber-700",
                },
                {
                  label: "Detratores",
                  value: dashboardKpi.detratores,
                  barClass: "bg-rose-500",
                  textClass: "text-rose-700",
                },
              ].map((item) => (
                <div key={item.label} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-700">{item.label}</span>
                    <span className={item.textClass}>{item.value}%</span>
                  </div>
                  <div className="h-3 rounded-full bg-slate-100">
                    <AnimatedBar
                      percent={item.value}
                      className={`h-3 rounded-full ${item.barClass}`}
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </MotionItem>
      </div>

      <div className="grid auto-rows-fr gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <MotionItem className="h-full">
          <Card className="h-full rounded-2xl border-slate-200">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-slate-900">
                Desempenho por unidade
              </CardTitle>
              <CardDescription>
                Ranking resumido das unidades fictícias no período.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Unidade</TableHead>
                    <TableHead>Respostas</TableHead>
                    <TableHead className="text-right">NPS</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {dashboardRanking.map((row) => {
                    const rowTone = getNpsTone(row.nps)

                    return (
                      <TableRow key={row.unidade_id}>
                        <TableCell className="font-medium text-slate-800">
                          {row.unidade}
                        </TableCell>
                        <TableCell className="text-slate-500">{row.total}</TableCell>
                        <TableCell className="text-right">
                          <span
                            className={`inline-flex min-w-16 items-center justify-center rounded-full border px-2.5 py-1 text-xs font-semibold ${rowTone.className}`}
                          >
                            {row.nps}
                          </span>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </MotionItem>

        <MotionItem className="h-full">
          <Card className="h-full rounded-2xl border-slate-200">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-slate-900">
                Comentários recentes
              </CardTitle>
              <CardDescription>
                Exemplo de leitura qualitativa em modo demonstração.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {dashboardComentarios.map((item) => (
                <div
                  key={item.codigo}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {item.unidade}
                      </p>
                      <p className="text-xs text-slate-500">{item.codigo}</p>
                    </div>
                    <span className="rounded-full bg-rose-100 px-2.5 py-1 text-xs font-semibold text-rose-700">
                      Nota {item.nota}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {item.comentario}
                  </p>

                  <p className="mt-3 text-xs text-slate-400">
                    Registrado em{" "}
                    {new Date(item.finalizado_em).toLocaleDateString("pt-BR")}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
        </MotionItem>
      </div>
    </MotionPage>
  )
}