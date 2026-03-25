import React from 'react'
import { format } from 'date-fns'

const STATUS_CLASS = {
    active: 'badge-active',
    released: 'badge-released',
    'on hold': 'badge-onhold',
}

export default function RecentJoiners({ joiners }) {
    return (
        <div className="section-card">
            <div className="section-title">
                <span className="section-title-accent" />
                Recent Joiners
                <span style={{
                    marginLeft: 'auto', fontSize: 11, fontWeight: 500,
                    color: '#64748B', background: '#EFF6FB',
                    padding: '2px 10px', borderRadius: 99
                }}>
                    Top {joiners.length} by DOJ
                </span>
            </div>

            <div className="rj-table-scroll">
                <table className="rj-table">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Resource Name</th>
                            <th>Type</th>
                            <th>DOJ</th>
                            <th>Joining Month</th>
                            <th>Project</th>
                            <th>Role</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {joiners.length === 0 ? (
                            <tr>
                                <td colSpan={8} style={{ textAlign: 'center', padding: 24, color: '#64748B' }}>
                                    No data matches the current filters.
                                </td>
                            </tr>
                        ) : joiners.map((r, i) => {
                            const doj = r.cignexDOJ ? format(new Date(r.cignexDOJ), 'dd-MM-yyyy') : '—'
                            const badgeKey = (r.status || '').toLowerCase()
                            const badgeClass = STATUS_CLASS[badgeKey] || ''
                            return (
                                <tr key={r.rlEmpId || i}>
                                    <td style={{ fontWeight: 700, color: '#0D7EA8' }}>{i + 1}</td>
                                    <td style={{ fontWeight: 600 }}>{r.resourceName}</td>
                                    <td>{r.type}</td>
                                    <td>{doj}</td>
                                    <td>{r.joiningMonth}</td>
                                    <td style={{ maxWidth: 160, overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                        {r.project}
                                    </td>
                                    <td>{r.role}</td>
                                    <td>
                                        <span className={`rj-status-badge ${badgeClass}`}>
                                            {r.status}
                                        </span>
                                    </td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
