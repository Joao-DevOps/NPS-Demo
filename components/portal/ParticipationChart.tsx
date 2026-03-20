"use client"

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts"

type Row = {
  mesLabel: string
  completas: number
  incompletas: number
}

export function ParticipationChart({ data }: { data: Row[] }) {
  return (
    <div className="h-[340px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="mesLabel" tickMargin={8} />
          <YAxis />
          <Tooltip />
          <Legend />

          {/* Cores padrão do portal */}
          <Bar
            dataKey="completas"
            name="Avaliações completas"
            stackId="a"
            fill="#2563eb"
            radius={[8, 8, 0, 0]}
            isAnimationActive
            animationDuration={650}
          />
          <Bar
            dataKey="incompletas"
            name="Avaliações incompletas"
            stackId="a"
            fill="#ef4444"
            radius={[8, 8, 0, 0]}
            isAnimationActive
            animationDuration={650}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
