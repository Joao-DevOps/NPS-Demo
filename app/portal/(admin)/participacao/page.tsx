import {
  participationByUnit,
  participationRows,
} from "@/lib/mock-data"
import {
  MotionItem,
  MotionPage,
  MotionStagger,
  AnimatedBar,
  AnimatedNumber,
} from "@/components/motion/MotionPage"
import { ParticipationChart } from "@/components/portal/ParticipationChart"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export default function ParticipacaoPage() {
  const totalCompletas = participationRows.reduce(
    (acc, item) => acc + item.completas,
    0
  )
  const totalIncompletas = participationRows.reduce(
    (acc, item) => acc + item.incompletas,
    0
  )
  const total = totalCompletas + totalIncompletas
  const taxaParticipacao = total ? Math.round((totalCompletas / total) * 100) : 0

  return (
    <MotionPage className="space-y-8">
      <MotionItem>
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="bg-[linear-gradient(135deg,#111827_0%,#1d4ed8_100%)] px-6 py-8 text-white sm:px-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs uppercase tracking-[0.18em] text-blue-100">
                  Engajamento da operação
                </p>
                <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                  Participação
                </h1>
                <p className="mt-3 text-sm leading-6 text-slate-200 sm:text-base">
                  Relatório demonstrativo de respostas completas e incompletas,
                  preservando a leitura visual do produto com dados fictícios.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/10 px-5 py-4 backdrop-blur-sm">
                <p className="text-xs uppercase tracking-[0.18em] text-blue-100">
                  Taxa consolidada
                </p>
                <div className="mt-2 flex items-end gap-2">
                  <AnimatedNumber
                    value={taxaParticipacao}
                    className="text-4xl font-semibold text-white"
                  />
                  <span className="pb-1 text-base font-semibold text-white">
                    %
                  </span>
                </div>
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
                <CardDescription>Base total</CardDescription>
                <CardTitle className="text-base font-semibold text-slate-800">
                  Avaliações no período
                </CardTitle>
              </CardHeader>
              <CardContent className="flex h-full flex-col justify-between">
                <AnimatedNumber
                  value={total}
                  className="text-4xl font-bold tracking-tight text-slate-900"
                />
                <p className="mt-3 text-sm text-slate-500">
                  Soma de respostas completas e incompletas.
                </p>
              </CardContent>
            </Card>
          </MotionItem>

          <MotionItem className="h-full">
            <Card className="h-full rounded-2xl border-slate-200">
              <CardHeader className="pb-2">
                <CardDescription>Concluídas</CardDescription>
                <CardTitle className="text-base font-semibold text-slate-800">
                  Avaliações completas
                </CardTitle>
              </CardHeader>
              <CardContent className="flex h-full flex-col justify-between">
                <AnimatedNumber
                  value={totalCompletas}
                  className="text-4xl font-bold tracking-tight text-blue-700"
                />
                <p className="mt-3 text-sm text-slate-500">
                  Respostas finalizadas com sucesso no cenário mockado.
                </p>
              </CardContent>
            </Card>
          </MotionItem>

          <MotionItem className="h-full">
            <Card className="h-full rounded-2xl border-slate-200">
              <CardHeader className="pb-2">
                <CardDescription>Não concluídas</CardDescription>
                <CardTitle className="text-base font-semibold text-slate-800">
                  Avaliações incompletas
                </CardTitle>
              </CardHeader>
              <CardContent className="flex h-full flex-col justify-between">
                <AnimatedNumber
                  value={totalIncompletas}
                  className="text-4xl font-bold tracking-tight text-rose-600"
                />
                <p className="mt-3 text-sm text-slate-500">
                  Interações iniciadas que não chegaram à conclusão.
                </p>
              </CardContent>
            </Card>
          </MotionItem>
        </div>
      </MotionStagger>

      <div className="grid auto-rows-fr gap-6 xl:grid-cols-[1.25fr_0.75fr]">
        <MotionItem className="h-full">
          <Card className="h-full rounded-2xl border-slate-200">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-slate-900">
                Evolução mensal
              </CardTitle>
              <CardDescription>
                Relação entre respostas completas e incompletas por mês.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ParticipationChart data={participationRows} />
            </CardContent>
          </Card>
        </MotionItem>

        <MotionItem className="h-full">
          <Card className="h-full rounded-2xl border-slate-200">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-slate-900">
                Participação por unidade
              </CardTitle>
              <CardDescription>
                Resumo das unidades fictícias acompanhadas.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {participationByUnit.map((item) => (
                <div key={item.unidade} className="space-y-2">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-medium text-slate-700">
                      {item.unidade}
                    </span>
                    <span className="text-sm text-slate-500">
                      {item.taxaParticipacao}%
                    </span>
                  </div>

                  <div className="h-3 rounded-full bg-slate-100">
                    <AnimatedBar
                      percent={item.taxaParticipacao}
                      className="h-3 rounded-full bg-emerald-500"
                    />
                  </div>

                  <p className="text-xs text-slate-500">
                    {item.completas} completas • {item.incompletas} incompletas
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