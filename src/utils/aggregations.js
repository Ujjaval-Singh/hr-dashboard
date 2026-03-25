/**
 * Pure aggregation functions over the (already filtered) resource array.
 */

// ─── KPIs ──────────────────────────────────────────────────
export function getKPIs(data) {
    const total = data.length
    const active = data.filter(r => r.status.toLowerCase() === 'active').length
    const allocated = data.filter(r => (r.allocationStatus || '').toLowerCase() === 'allocated').length
    const unallocated = data.filter(r => (r.allocationStatus || '').toLowerCase() === 'unallocated').length

    const employeeCount = data.filter(r => (r.type || '').toLowerCase() === 'employee').length
    const contractorOnshore = data.filter(r =>
        (r.type || '').toLowerCase() === 'contractor' &&
        (r.offeredLocation || '').toUpperCase() === 'USA'
    ).length
    const contractorOffshore = data.filter(r =>
        (r.type || '').toLowerCase() === 'contractor' &&
        (r.offeredLocation || '').toUpperCase() !== 'USA'
    ).length

    return { total, active, allocated, unallocated, employeeCount, contractorOnshore, contractorOffshore }
}

// ─── Donut (Status distribution) ───────────────────────────
export function getStatusDist(data) {
    const counts = {}
    data.forEach(r => {
        const s = r.status || 'Unknown'
        counts[s] = (counts[s] || 0) + 1
    })
    return Object.entries(counts).map(([name, value]) => ({ name, value }))
}

// ─── Stacked bar (Project vs Active/Released) ───────────────
export function getProjectAllocation(data) {
    const map = {}
    data.forEach(r => {
        const proj = r.project || 'Unknown'
        if (!map[proj]) map[proj] = { project: proj, Active: 0, Released: 0, 'On Hold': 0 }
        const s = r.status || ''
        if (s.toLowerCase() === 'active') map[proj].Active++
        else if (s.toLowerCase() === 'released') map[proj].Released++
        else map[proj]['On Hold']++
    })
    return Object.values(map)
        .sort((a, b) => (b.Active + b.Released) - (a.Active + a.Released))
        .slice(0, 10)
}

// ─── Location counts (for map bubbles) ─────────────────────
export function getLocationCounts(data) {
    const map = {}
    data.forEach(r => {
        const loc = r.offeredLocation || r.currentLocation || ''
        if (!loc) return
        map[loc] = (map[loc] || 0) + 1
    })
    return Object.entries(map).map(([city, count]) => ({ city, count }))
}

// ─── Recent Joiners (top 10 by DOJ desc) ─────────────────
export function getRecentJoiners(data, n = 10) {
    return [...data]
        .filter(r => r.cignexDOJ)
        .sort((a, b) => new Date(b.cignexDOJ) - new Date(a.cignexDOJ))
        .slice(0, n)
}

// ─── Unique values for filter dropdowns ────────────────────
export function getUniqueValues(data, field) {
    const vals = [...new Set(data.map(r => r[field]).filter(Boolean))]
    return vals.sort()
}
