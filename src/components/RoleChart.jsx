import React from 'react'
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, Cell
} from 'recharts'

// Show top roles distribution
export default function RoleChart({ data }) {
    // aggregate by role
    const roleMap = {}
    data.forEach(r => {
        const role = r.role || 'Unknown'
        roleMap[role] = (roleMap[role] || 0) + 1
    })
    const chartData = Object.entries(roleMap)
        .map(([role, count]) => ({ role, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 8)

    const GRAD_COLOURS = [
        '#3B82F6', '#22C55E', '#F59E0B', '#EF4444',
        '#8B5CF6', '#0D9488', '#EC4899', '#F97316'
    ]

    return (
        <div className="section-card" style={{ minHeight: 300 }}>
            <div className="section-title">
                <span className="section-title-accent" />
                Role-wise Distribution
            </div>

            <ResponsiveContainer width="100%" height={240}>
                <BarChart
                    data={chartData}
                    margin={{ top: 8, right: 16, left: -10, bottom: 48 }}
                    barSize={28}
                >
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                    <XAxis
                        dataKey="role"
                        tick={{ fontSize: 10, fill: '#334155', fontWeight: 500 }}
                        angle={-35}
                        textAnchor="end"
                        interval={0}
                        axisLine={false}
                        tickLine={false}
                    />
                    <YAxis tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
                    <Tooltip
                        cursor={{ fill: 'rgba(13,126,168,0.06)' }}
                        contentStyle={{
                            borderRadius: 10, border: 'none',
                            boxShadow: '0 4px 20px rgba(0,0,0,0.12)',
                            fontFamily: 'Inter,sans-serif', fontSize: 12
                        }}
                        formatter={v => [`${v} resources`, 'Count']}
                    />
                    <Bar dataKey="count" radius={[6, 6, 0, 0]} label={{ position: 'top', fontSize: 11, fill: '#334155', fontWeight: 700 }}>
                        {chartData.map((_, i) => (
                            <Cell key={i} fill={GRAD_COLOURS[i % GRAD_COLOURS.length]} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}
