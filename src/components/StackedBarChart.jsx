import React from 'react'
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid,
    Tooltip, Legend, ResponsiveContainer, LabelList
} from 'recharts'

const COLOURS = {
    Active: '#22C55E',
    Released: '#EF4444',
    'On Hold': '#F59E0B',
}

function CustomTooltip({ active, payload, label }) {
    if (!active || !payload?.length) return null
    return (
        <div style={{
            background: '#fff', borderRadius: 10, padding: '10px 16px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.12)', fontFamily: 'Inter,sans-serif'
        }}>
            <div style={{ fontWeight: 700, color: '#1E3A6E', fontSize: 12, marginBottom: 6 }}>{label}</div>
            {payload.map(p => (
                <div key={p.dataKey} style={{ display: 'flex', gap: 8, fontSize: 12, color: p.color, fontWeight: 600 }}>
                    <span>{p.dataKey}:</span><span>{p.value}</span>
                </div>
            ))}
        </div>
    )
}

export default function StackedBarChart({ data }) {
    return (
        <div className="section-card" style={{ minHeight: 300 }}>
            <div className="section-title">
                <span className="section-title-accent" />
                Project-Wise Resource Allocation
            </div>

            <ResponsiveContainer width="100%" height={240}>
                <BarChart
                    data={data}
                    layout="vertical"
                    margin={{ top: 4, right: 48, left: 10, bottom: 4 }}
                    barSize={18}
                >
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E2E8F0" />
                    <XAxis type="number" tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
                    <YAxis
                        type="category"
                        dataKey="project"
                        width={140}
                        tick={{ fontSize: 11, fill: '#334155', fontWeight: 500 }}
                        axisLine={false}
                        tickLine={false}
                    />
                    <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(13,126,168,0.06)' }} />
                    <Legend
                        verticalAlign="top"
                        iconType="circle"
                        iconSize={10}
                        wrapperStyle={{ fontSize: 12, fontFamily: 'Inter,sans-serif', paddingBottom: 8 }}
                    />
                    <Bar dataKey="Active" stackId="a" fill={COLOURS.Active} radius={[0, 0, 0, 0]}>
                        <LabelList dataKey="Active" position="right" style={{ fontSize: 11, fill: '#334155', fontWeight: 600 }}
                            formatter={v => v > 0 ? v : ''} />
                    </Bar>
                    <Bar dataKey="Released" stackId="a" fill={COLOURS.Released} radius={[0, 4, 4, 0]}>
                        <LabelList dataKey="Released" position="right" style={{ fontSize: 11, fill: '#334155', fontWeight: 600 }}
                            formatter={v => v > 0 ? v : ''} />
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}
