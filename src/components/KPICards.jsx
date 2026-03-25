import React from 'react'
import { motion } from 'framer-motion'
import {
    Users, CheckCircle, XCircle, BarChart2,
    UserMinus, Clock
} from 'lucide-react'

const CARDS = [
    {
        key: 'total',
        label: 'Total\nResources',
        gradient: 'var(--grad-blue)',
        Icon: Users,
        unit: '',
        sub: 'All tracked resources',
        badge: '📊',
    },
    {
        key: 'active',
        label: 'Active\nResources',
        gradient: 'var(--grad-green)',
        Icon: CheckCircle,
        unit: '',
        sub: 'Currently engaged',
        badge: '✅',
    },
    {
        key: 'employeeCount',
        label: 'Number of\nEmployee',
        gradient: 'var(--grad-red)',
        Icon: Users,
        unit: '',
        sub: 'Full-time staff',
        badge: '👥',
    },
    {
        key: 'allocated',
        label: 'Allocated\nResources',
        gradient: 'var(--grad-teal)',
        Icon: BarChart2,
        unit: '',
        sub: 'With active allocation',
        badge: '📌',
    },
    {
        key: 'unallocated',
        label: 'Unallocated\nResources',
        gradient: 'var(--grad-purple)',
        Icon: UserMinus,
        unit: '',
        sub: 'Available bench',
        badge: '⏳',
    },
    {
        key: 'contractor',
        label: 'Number of\nContractor',
        gradient: 'var(--grad-orange)',
        Icon: Clock,
        unit: '',
        sub: 'External workforce',
        badge: '📅',
        special: true
    },
]

const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08 } }
}

const cardVariants = {
    hidden: { opacity: 0, y: 28, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.42, ease: 'easeOut' } }
}

export default function KPICards({ kpis }) {
    return (
        <motion.div
            className="kpi-grid"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            {CARDS.map(card => {
                if (card.key === 'contractor') {
                    return (
                        <ContractorCard
                            key={card.key}
                            card={card}
                            onshore={kpis.contractorOnshore}
                            offshore={kpis.contractorOffshore}
                        />
                    )
                }
                return <KPICard key={card.key} card={card} value={kpis[card.key]} />
            })}
        </motion.div>
    )
}

function KPICard({ card, value }) {
    const { label, gradient, Icon, unit, sub } = card
    return (
        <motion.div
            className="kpi-card"
            style={{ background: gradient }}
            variants={cardVariants}
            whileHover={{ scale: 1.02 }}
        >
            <div className="kpi-card-header">
                <div className="kpi-icon">
                    <Icon size={20} color="#fff" strokeWidth={2} />
                </div>
                <div className="kpi-label">{label}</div>
            </div>
            <div className="kpi-value">
                {value ?? '0'}
                {unit && <span className="kpi-unit"> {unit}</span>}
            </div>
            <div className="kpi-sub">{sub}</div>
        </motion.div>
    )
}

function ContractorCard({ card, onshore, offshore }) {
    const { label, gradient, Icon, sub } = card
    const total = (onshore || 0) + (offshore || 0)

    return (
        <motion.div
            className="kpi-card"
            style={{ background: gradient }}
            variants={cardVariants}
            whileHover={{ scale: 1.02 }}
        >
            <div className="kpi-card-header">
                <div className="kpi-icon">
                    <Icon size={20} color="#fff" strokeWidth={2} />
                </div>
                <div className="kpi-label">{label}</div>
            </div>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px' }}>
                <div className="kpi-value">{total}</div>
                <div style={{ display: 'flex', gap: '8px', fontSize: '0.75rem', color: 'rgba(255,255,255,0.9)', fontWeight: 600 }}>
                    <div style={{ background: 'rgba(0,0,0,0.15)', padding: '2px 6px', borderRadius: '4px' }}>
                        On: {onshore}
                    </div>
                    <div style={{ background: 'rgba(0,0,0,0.15)', padding: '2px 6px', borderRadius: '4px' }}>
                        Off: {offshore}
                    </div>
                </div>
            </div>

            <div className="kpi-sub">{sub}</div>
        </motion.div>
    )
}
