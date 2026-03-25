import { useState, useMemo } from 'react'
import { subMonths } from 'date-fns'

const DEFAULT_FILTERS = {
    project: 'All',
    rm: 'All',
    role: 'All',
    location: 'All',
    joiningMonth: 'All',
    status: 'All',
    primarySkills: 'All',
}

export function useFilters(rawData) {
    const [filters, setFilters] = useState(DEFAULT_FILTERS)

    const filteredData = useMemo(() => {
        if (!rawData.length) return []

        return rawData.filter(r => {
            if (filters.project !== 'All' && r.project !== filters.project) return false
            if (filters.rm !== 'All' && r.rm !== filters.rm) return false
            if (filters.role !== 'All' && r.role !== filters.role) return false
            if (filters.location !== 'All' && r.offeredLocation !== filters.location) return false
            if (filters.joiningMonth !== 'All' && r.joiningMonth !== filters.joiningMonth) return false
            if (filters.status !== 'All' && r.status !== filters.status) return false
            if (filters.primarySkills !== 'All' && r.primarySkills !== filters.primarySkills) return false
            return true
        })
    }, [rawData, filters])

    const setFilter = (key, value) => setFilters(prev => ({ ...prev, [key]: value }))
    const resetFilters = () => setFilters(DEFAULT_FILTERS)

    return { filters, filteredData, setFilter, resetFilters }
}
