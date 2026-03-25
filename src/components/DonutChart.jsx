import React from 'react'
import {
    PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend
} from 'recharts'

const STATUS_COLOURS = {
    Active: '#22C55E',
    Released: '#EF4444',
    'On Hold': '#F59E0B',
    Unknown: '#94A3B8',
}

const RADIAN = Math.PI / 180

function renderCustomLabel({ cx, cy, midAngle, outerRadius, percent, name }) {
    if (percent < 0.04) return null
    const radius = outerRadius + 18
    const x = cx + radius * Math.cos(-midAngle * RADIAN)
    const y = cy + radius * Math.sin(-midAngle * RADIAN)
    return (
        <text x={x} y={y} fill="#334155" textAnchor={x > cx ? 'start' : 'end'}
            dominantBaseline="central" fontSize={11} fontWeight={600}>
            {(percent * 100).toFixed(1)}%
        </text>
    )
}

function CustomTooltip({ active, payload }) {
    if (!active || !payload?.length) return null
    const { name, value } = payload[0]
    return (
        <div style={{
            background: '#fff', borderRadius: 10, padding: '10px 16px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.12)',
            fontFamily: 'Inter, sans-serif'
        }}>
            <div style={{ fontWeight: 700, color: STATUS_COLOURS[name] || '#64748B', fontSize: 13 }}>{name}</div>
            <div style={{ color: '#334155', fontSize: 13, marginTop: 2 }}>{value} resource{value !== 1 ? 's' : ''}</div>
        </div>
    )
}

export default function DonutChart({ data }) {
    const total = data.reduce((s, d) => s + d.value, 0)

    return (
        <div className="section-card" style={{ minHeight: 300 }}>
            <div className="section-title">
                <span className="section-title-accent" />
                Resource Status
            </div>

            <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius={62}
                        outerRadius={90}
                        paddingAngle={3}
                        dataKey="value"
                        labelLine={false}
                        label={renderCustomLabel}
                    >
                        {data.map((entry) => (
                            <Cell
                                key={entry.name}
                                fill={STATUS_COLOURS[entry.name] || '#94A3B8'}
                                stroke="none"
                            />
                        ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                </PieChart>
            </ResponsiveContainer>

            {/* Centre label */}
            <div style={{ marginTop: -16 }} />

            {/* Legend */}
            <div className="donut-legend">
                {data.map(d => (
                    <div key={d.name} className="legend-item">
                        <span className="legend-dot" style={{ background: STATUS_COLOURS[d.name] || '#94A3B8' }} />
                        <span>{d.name}</span>
                        <span className="legend-count">{d.value}</span>
                        <span className="legend-pct">({total ? ((d.value / total) * 100).toFixed(1) : 0}%)</span>
                    </div>
                ))}
            </div>
        </div>
    )
}
