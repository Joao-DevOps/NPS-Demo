export type DashboardKpi = {
  nps: number
  totalRespostas: number
  promotores: number
  neutros: number
  detratores: number
}

export type EvolucaoRow = {
  mes: string
  nps: number
}

export type RankingRow = {
  unidade_id: string
  unidade: string
  total: number
  nps: number
}

export type ComentarioRow = {
  codigo: string
  unidade: string
  nota: number
  comentario: string
  finalizado_em: string
}

export type ComparativeRow = {
  unidade: string
  nps: number
  respostas: number
  participacao: number
}

export type ParticipationRow = {
  mesLabel: string
  completas: number
  incompletas: number
}

export type ParticipationByUnitRow = {
  unidade: string
  completas: number
  incompletas: number
  taxaParticipacao: number
}

export type RespostaRow = {
  id: string
  unidadeId: string
  unidade: string
  score: number
  status: "completed" | "abandoned"
  data: string
}

export const unidades = [
  { id: "u-centro", nome: "Unidade Centro" },
  { id: "u-norte", nome: "Unidade Norte" },
  { id: "u-sul", nome: "Unidade Sul" },
]

export const perguntas = [
  {
    id: "p-atendimento",
    titulo: "Como você avalia sua experiência geral?",
    ordem: 1,
  },
]

export const respostas: RespostaRow[] = [
  {
    id: "r-001",
    unidadeId: "u-centro",
    unidade: "Unidade Centro",
    score: 10,
    status: "completed",
    data: "2026-01-05T10:00:00",
  },
  {
    id: "r-002",
    unidadeId: "u-centro",
    unidade: "Unidade Centro",
    score: 9,
    status: "completed",
    data: "2026-01-12T11:40:00",
  },
  {
    id: "r-003",
    unidadeId: "u-centro",
    unidade: "Unidade Centro",
    score: 8,
    status: "completed",
    data: "2026-02-03T14:10:00",
  },
  {
    id: "r-004",
    unidadeId: "u-centro",
    unidade: "Unidade Centro",
    score: 10,
    status: "completed",
    data: "2026-02-18T09:30:00",
  },
  {
    id: "r-005",
    unidadeId: "u-centro",
    unidade: "Unidade Centro",
    score: 7,
    status: "abandoned",
    data: "2026-03-01T16:15:00",
  },
  {
    id: "r-006",
    unidadeId: "u-centro",
    unidade: "Unidade Centro",
    score: 9,
    status: "completed",
    data: "2026-03-10T08:25:00",
  },
  {
    id: "r-007",
    unidadeId: "u-norte",
    unidade: "Unidade Norte",
    score: 8,
    status: "completed",
    data: "2026-01-08T13:00:00",
  },
  {
    id: "r-008",
    unidadeId: "u-norte",
    unidade: "Unidade Norte",
    score: 7,
    status: "completed",
    data: "2026-01-21T17:45:00",
  },
  {
    id: "r-009",
    unidadeId: "u-norte",
    unidade: "Unidade Norte",
    score: 6,
    status: "completed",
    data: "2026-02-06T10:20:00",
  },
  {
    id: "r-010",
    unidadeId: "u-norte",
    unidade: "Unidade Norte",
    score: 9,
    status: "completed",
    data: "2026-02-22T12:05:00",
  },
  {
    id: "r-011",
    unidadeId: "u-norte",
    unidade: "Unidade Norte",
    score: 5,
    status: "abandoned",
    data: "2026-03-02T15:30:00",
  },
  {
    id: "r-012",
    unidadeId: "u-norte",
    unidade: "Unidade Norte",
    score: 8,
    status: "completed",
    data: "2026-03-14T09:50:00",
  },
  {
    id: "r-013",
    unidadeId: "u-sul",
    unidade: "Unidade Sul",
    score: 10,
    status: "completed",
    data: "2026-01-11T08:40:00",
  },
  {
    id: "r-014",
    unidadeId: "u-sul",
    unidade: "Unidade Sul",
    score: 9,
    status: "completed",
    data: "2026-01-27T14:55:00",
  },
  {
    id: "r-015",
    unidadeId: "u-sul",
    unidade: "Unidade Sul",
    score: 7,
    status: "completed",
    data: "2026-02-10T11:15:00",
  },
  {
    id: "r-016",
    unidadeId: "u-sul",
    unidade: "Unidade Sul",
    score: 10,
    status: "completed",
    data: "2026-02-25T16:00:00",
  },
  {
    id: "r-017",
    unidadeId: "u-sul",
    unidade: "Unidade Sul",
    score: 6,
    status: "abandoned",
    data: "2026-03-05T10:10:00",
  },
  {
    id: "r-018",
    unidadeId: "u-sul",
    unidade: "Unidade Sul",
    score: 9,
    status: "completed",
    data: "2026-03-17T18:20:00",
  },
]

export const dashboardKpi: DashboardKpi = {
  nps: 50,
  totalRespostas: 18,
  promotores: 8,
  neutros: 6,
  detratores: 4,
}

export const dashboardEvolucao: EvolucaoRow[] = [
  { mes: "Jan", nps: 50 },
  { mes: "Fev", nps: 50 },
  { mes: "Mar", nps: 50 },
]

export const dashboardRanking: RankingRow[] = [
  { unidade_id: "u-sul", unidade: "Unidade Sul", total: 6, nps: 50 },
  { unidade_id: "u-centro", unidade: "Unidade Centro", total: 6, nps: 50 },
  { unidade_id: "u-norte", unidade: "Unidade Norte", total: 6, nps: 0 },
]

export const dashboardComentarios: ComentarioRow[] = [
  {
    codigo: "AV-1042",
    unidade: "Unidade Norte",
    nota: 6,
    comentario: "Tempo de espera acima do esperado no horário de pico.",
    finalizado_em: "2026-03-14T09:50:00",
  },
  {
    codigo: "AV-1043",
    unidade: "Unidade Sul",
    nota: 10,
    comentario: "Equipe cordial e atendimento muito ágil.",
    finalizado_em: "2026-03-17T18:20:00",
  },
]

export const comparativeRows: ComparativeRow[] = [
  { unidade: "Unidade Centro", nps: 50, respostas: 6, participacao: 83 },
  { unidade: "Unidade Norte", nps: 0, respostas: 6, participacao: 71 },
  { unidade: "Unidade Sul", nps: 50, respostas: 6, participacao: 79 },
]

export const participationRows: ParticipationRow[] = [
  { mesLabel: "Jan/26", completas: 5, incompletas: 1 },
  { mesLabel: "Fev/26", completas: 6, incompletas: 0 },
  { mesLabel: "Mar/26", completas: 4, incompletas: 2 },
]

export const participationByUnit: ParticipationByUnitRow[] = [
  {
    unidade: "Unidade Centro",
    completas: 60,
    incompletas: 12,
    taxaParticipacao: 83,
  },
  {
    unidade: "Unidade Norte",
    completas: 50,
    incompletas: 20,
    taxaParticipacao: 71,
  },
  {
    unidade: "Unidade Sul",
    completas: 60,
    incompletas: 16,
    taxaParticipacao: 79,
  },
]