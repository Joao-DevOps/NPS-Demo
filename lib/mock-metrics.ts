import { respostas } from "./mock-data"

export function calcularNPS() {
  const promotores = respostas.filter((r) => r.score >= 9).length
  const detratores = respostas.filter((r) => r.score <= 6).length
  const total = respostas.length

  if (total === 0) return 0

  return Math.round(((promotores - detratores) / total) * 100)
}