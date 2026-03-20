import { comparativeRows, perguntas } from "@/lib/mock-data"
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
  if (nps >= 75) return "border-emerald-200 bg-emerald-50 text-emerald-700"
  if (nps >= 50) return "border-blue-200 bg-blue-50 text-blue-700"
  return "border-amber-200 bg-amber-50 text-amber-700"
}

export default function ComparativoPage() {
  const melhorNps = Math.max(...comparativeRows.map((row) => row.nps), 1)
  const totalRespostas = comparativeRows.reduce((acc, row) => acc + row.respostas, 0)
  const mediaParticipacao = Math.round(
    comparativeRows.reduce((acc, row) => acc + row.participacao, 0) /
    comparativeRows.length
  )

  return (
    <MotionPage className="space-y-8">
      <MotionItem>
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="bg-[linear-gradient(135deg,#0f172a_0%,#1e293b_55%,#2563eb_100%)] px-6 py-8 text-white sm:px-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl space-y-3">
                <Badge className="border-white/15 bg-white/10 text-white hover:bg-white/10">
                  Comparativo entre unidades
                </Badge>
                <div>
                  <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                    Comparativo
                  </h1>
                  <p className="mt-2 text-sm leading-6 text-slate-200 sm:text-base">
                    Comparação demonstrativa entre unidades fictícias,
                    preservando a leitura visual do portal sem expor dados reais.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/10 px-5 py-4 backdrop-blur-sm">
                <p className="text-xs uppercase tracking-[0.18em] text-blue-100">
                  Pergunta analisada
                </p>
                <p className="mt-2 max-w-xs text-sm font-medium leading-6 text-white">
                  {perguntas[0]?.titulo ?? "Experiência geral"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </MotionItem>

      <MotionStagger>
        <div className="grid auto-rows-fr gap-4 md:grid-cols-3">
          <MotionItem className="h-full">
            <Card className="h-full rounded-2xl border-slate-200">
              <CardHeader className="pb-2">
                <CardDescription>Base comparada</CardDescription>
                <CardTitle className="text-base font-semibold text-slate-800">
                  Total de respostas
                </CardTitle>
              </CardHeader>
              <CardContent className="flex h-full flex-col justify-between">
                <AnimatedNumber
                  value={totalRespostas}
                  className="text-4xl font-bold tracking-tight text-slate-900"
                />
                <p className="mt-3 text-sm text-slate-500">
                  Soma das unidades incluídas no recorte demonstrativo.
                </p>
              </CardContent>
            </Card>
          </MotionItem>

          <MotionItem className="h-full">
            <Card className="h-full rounded-2xl border-slate-200">
              <CardHeader className="pb-2">
                <CardDescription>Destaque do período</CardDescription>
                <CardTitle className="text-base font-semibold text-slate-800">
                  Melhor NPS
                </CardTitle>
              </CardHeader>
              <CardContent className="flex h-full flex-col justify-between">
                <AnimatedNumber
                  value={melhorNps}
                  className="text-4xl font-bold tracking-tight text-blue-700"
                />
                <p className="mt-3 text-sm text-slate-500">
                  Melhor índice observado entre as unidades fictícias.
                </p>
              </CardContent>
            </Card>
          </MotionItem>

          <MotionItem className="h-full">
            <Card className="h-full rounded-2xl border-slate-200">
              <CardHeader className="pb-2">
                <CardDescription>Engajamento médio</CardDescription>
                <CardTitle className="text-base font-semibold text-slate-800">
                  Participação
                </CardTitle>
              </CardHeader>
              <CardContent className="flex h-full flex-col justify-between">
                <div className="flex items-end gap-1">
                  <AnimatedNumber
                    value={mediaParticipacao}
                    className="text-4xl font-bold tracking-tight text-emerald-600"
                  />
                  <span className="pb-1 text-base font-semibold text-emerald-600">
                    %
                  </span>
                </div>
                <p className="mt-3 text-sm text-slate-500">
                  Participação média estimada entre as unidades exibidas.
                </p>
              </CardContent>
            </Card>
          </MotionItem>
        </div>
      </MotionStagger>

      <MotionStagger>
        <div className="grid auto-rows-fr gap-4 xl:grid-cols-3">
          {comparativeRows.map((row) => (
            <MotionItem key={row.unidade} className="h-full">
              <Card className="h-full rounded-2xl border-slate-200">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <CardTitle className="text-lg font-semibold text-slate-900">
                        {row.unidade}
                      </CardTitle>
                      <CardDescription>
                        Visão resumida de desempenho no período.
                      </CardDescription>
                    </div>
                    <span
                      className={`inline-flex min-w-16 items-center justify-center rounded-full border px-2.5 py-1 text-xs font-semibold ${getNpsTone(
                        row.nps
                      )}`}
                    >
                      NPS {row.nps}
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="flex h-full flex-col justify-between space-y-5">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-2xl bg-slate-50 p-4">
                      <p className="text-xs uppercase tracking-wide text-slate-500">
                        Respostas
                      </p>
                      <p className="mt-2 text-2xl font-semibold text-slate-900">
                        {row.respostas}
                      </p>
                    </div>

                    <div className="rounded-2xl bg-slate-50 p-4">
                      <p className="text-xs uppercase tracking-wide text-slate-500">
                        Participação
                      </p>
                      <p className="mt-2 text-2xl font-semibold text-slate-900">
                        {row.participacao}%
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-slate-700">
                        Índice relativo
                      </span>
                      <span className="text-slate-500">{row.nps} pts</span>
                    </div>

                    <div className="h-3 rounded-full bg-slate-100">
                      <AnimatedBar
                        percent={(row.nps / melhorNps) * 100}
                        className="h-3 rounded-full bg-blue-600"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </MotionItem>
          ))}
        </div>
      </MotionStagger>

      <MotionItem>
        <Card className="rounded-2xl border-slate-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-slate-900">
              Quadro comparativo
            </CardTitle>
            <CardDescription>
              Leitura tabular para comparação rápida entre resultados.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Unidade</TableHead>
                  <TableHead>NPS</TableHead>
                  <TableHead>Respostas</TableHead>
                  <TableHead>Participação</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {comparativeRows.map((row) => (
                  <TableRow key={row.unidade}>
                    <TableCell className="font-medium text-slate-800">
                      {row.unidade}
                    </TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex min-w-14 items-center justify-center rounded-full border px-2.5 py-1 text-xs font-semibold ${getNpsTone(
                          row.nps
                        )}`}
                      >
                        {row.nps}
                      </span>
                    </TableCell>
                    <TableCell className="text-slate-600">{row.respostas}</TableCell>
                    <TableCell className="text-slate-600">
                      {row.participacao}%
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </MotionItem>
    </MotionPage>
  )
}