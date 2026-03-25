import React from 'react'
import { ChevronDown, RotateCcw } from 'lucide-react'
import { getUniqueValues } from '../utils/aggregations'

export default function FilterBar({ rawData, filters, setFilter, resetFilters }) {
    const projects = getUniqueValues(rawData, 'project')
    const rms = getUniqueValues(rawData, 'rm')
    const roles = getUniqueValues(rawData, 'role')
    const locations = getUniqueValues(rawData, 'offeredLocation')
    const joiningMonths = getUniqueValues(rawData, 'joiningMonth')
    const statuses = getUniqueValues(rawData, 'status')
    const primarySkills = getUniqueValues(rawData, 'primarySkills')

    return (
        <div className="filter-bar">
            <span className="filter-bar-label">Filters</span>

            <FilterSelect
                id="f-project"
                label="Project"
                value={filters.project}
                options={projects}
                onChange={v => setFilter('project', v)}
            />
            <FilterSelect
                id="f-rm"
                label="RM"
                value={filters.rm}
                options={rms}
                onChange={v => setFilter('rm', v)}
            />
            <FilterSelect
                id="f-role"
                label="Role"
                value={filters.role}
                options={roles}
                onChange={v => setFilter('role', v)}
            />
            <FilterSelect
                id="f-location"
                label="Location"
                value={filters.location}
                options={locations}
                onChange={v => setFilter('location', v)}
            />
            <FilterSelect
                id="f-month"
                label="Joining Month"
                value={filters.joiningMonth}
                options={joiningMonths}
                onChange={v => setFilter('joiningMonth', v)}
            />
            <FilterSelect
                id="f-status"
                label="Status"
                value={filters.status}
                options={statuses}
                onChange={v => setFilter('status', v)}
            />
            <FilterSelect
                id="f-skills"
                label="Primary Skills"
                value={filters.primarySkills}
                options={primarySkills}
                onChange={v => setFilter('primarySkills', v)}
            />

            <button className="filter-reset-btn" onClick={resetFilters} title="Reset all filters">
                <RotateCcw size={13} />
                Reset
            </button>
        </div>
    )
}

function FilterSelect({ id, label, value, options, onChange }) {
    return (
        <div className="filter-select-wrap">
            <label htmlFor={id}>{label}</label>
            <select
                id={id}
                className="filter-select"
                value={value}
                onChange={e => onChange(e.target.value)}
            >
                <option value="All">All</option>
                {options.map(o => <option key={o} value={o}>{o}</option>)}
            </select>
            <ChevronDown size={14} className="filter-select-icon" />
        </div>
    )
}
