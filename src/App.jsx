import React, { useEffect, useState, useMemo } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AlertCircle } from 'lucide-react'

import { loadExcelData } from './utils/dataLoader'
import {
    getKPIs, getStatusDist, getProjectAllocation,
    getLocationCounts, getRecentJoiners
} from './utils/aggregations'
import { useFilters } from './hooks/useFilters'

import Header from './components/Header'
import FilterBar from './components/FilterBar'
import KPICards from './components/KPICards'
import DonutChart from './components/DonutChart'
import StackedBarChart from './components/StackedBarChart'
import RoleChart from './components/RoleChart'
import LocationMap from './components/LocationMap'
import RecentJoiners from './components/RecentJoiners'

export default function App() {
    const [rawData, setRawData] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    /* ── Load Excel on mount ── */
    useEffect(() => {
        loadExcelData()
            .then(data => { setRawData(data); setLoading(false) })
            .catch(err => { setError(err.message); setLoading(false) })
    }, [])

    /* ── Filters (hook) ── */
    const { filters, filteredData, setFilter, resetFilters } = useFilters(rawData)

    /* ── Derived aggregations (all memoised) ── */
    const kpis = useMemo(() => getKPIs(filteredData), [filteredData])
    const statusDist = useMemo(() => getStatusDist(filteredData), [filteredData])
    const projectAlloc = useMemo(() => getProjectAllocation(filteredData), [filteredData])
    const locationCounts = useMemo(() => getLocationCounts(filteredData), [filteredData])
    const recentJoiners = useMemo(() => getRecentJoiners(filteredData, 10), [filteredData])

    /* ── Loading state ── */
    if (loading) {
        return (
            <div className="loading-screen">
                <div className="spinner" />
                <div className="loading-text">Loading Alight Resource Data…</div>
                <div className="text-muted" style={{ fontSize: '0.8rem' }}>Parsing Alight_Master.xlsx</div>
            </div>
        )
    }

    /* ── Error state ── */
    if (error) {
        return (
            <div className="error-screen">
                <div className="error-box">
                    <AlertCircle size={40} color="#C53030" style={{ margin: '0 auto 12px' }} />
                    <h2>Failed to load data</h2>
                    <p style={{ marginTop: 8 }}>{error}</p>
                    <p style={{ marginTop: 12 }}>
                        Make sure <code>public/data/Alight_Master.xlsx</code> exists and the
                        dev server is running.
                    </p>
                </div>
            </div>
        )
    }

    /* ── Main Dashboard ── */
    return (
        <div className="app-shell">
            {/* 1. Header */}
            <Header />

            <main className="main-content">
                {/* 2. Filter Bar */}
                <FilterBar
                    rawData={rawData}
                    filters={filters}
                    setFilter={setFilter}
                    resetFilters={resetFilters}
                />

                {/* 3. KPI Cards */}
                <KPICards kpis={kpis} />

                {/* 4. Chart Row */}
                <div className="charts-row">
                    <DonutChart data={statusDist} />
                    <StackedBarChart data={projectAlloc} />
                    <RoleChart data={filteredData} />
                </div>

                {/* 5. Bottom Row: Map + Recent Joiners Table */}
                <div className="bottom-row">
                    <LocationMap locationCounts={locationCounts} />
                    <RecentJoiners joiners={recentJoiners} />
                </div>
            </main>

            {/* Footer */}
            <footer className="footer-bar">
                <div className="footer-user">
                    <div className="footer-avatar">US</div>
                    <div>
                        <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>Ujjaval Singh</div>
                        <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.6)' }}>HR &amp; Admin</div>
                    </div>
                </div>
                <div>
                    Showing <strong style={{ color: '#fff' }}>{filteredData.length}</strong> of{' '}
                    <strong style={{ color: '#fff' }}>{rawData.length}</strong> resources
                </div>
                <div>Resource Solutions Pvt. Ltd. © {new Date().getFullYear()}</div>
            </footer>
        </div>
    )
}
