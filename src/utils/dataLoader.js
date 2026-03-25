import * as XLSX from 'xlsx'

/**
 * Fetches and parses the Excel file at /data/Alight_Master.xlsx
 * Returns an array of resource objects with normalised field names.
 */
export async function loadExcelData() {
    const response = await fetch('/data/_Master Sheet.xlsx')
    if (!response.ok) throw new Error('Could not load Alight_Master.xlsx from /data/')

    const buffer = await response.arrayBuffer()
    const wb = XLSX.read(buffer, { type: 'array', cellDates: true })
    const ws = wb.Sheets[wb.SheetNames[0]]

    // raw rows including header
    const raw = XLSX.utils.sheet_to_json(ws, { header: 1, defval: '' })
    if (raw.length < 2) return []

    const headers = raw[0].map(h => String(h).trim())

    const resources = raw.slice(1).map(row => {
        const obj = {}
        headers.forEach((h, i) => { obj[h] = row[i] !== undefined ? row[i] : '' })
        return obj
    }).filter(r => r['Resource Name'] && String(r['Resource Name']).trim() !== '')

    // Normalise & type-cast
    return resources.map(r => ({
        resourceName: clean(r['Resource Name']),
        rlEmpId: clean(r['RL Emp Id']),
        type: clean(r['Type']),
        status: clean(r['Status']),
        role: clean(r['Role']),
        project: clean(r['Project']),
        rm: clean(r['RM']),
        primarySkills: clean(r['Primary Skills']),
        cignexDOJ: parseDate(r['Cignex DOJ']),
        joiningMonth: clean(r['Joining Month']),
        alightId: clean(r['Alight ID']),
        allocationDate: parseDate(r['Alight Allocation Date']),
        endDate: parseDate(r['Alight End Date']),
        allocationStatus: clean(r['Allocation Status']),
        alightExpMonths: parseNum(r['Alight Exp (Months)']),
        offeredLocation: clean(r['Offered Location']),
        currentLocation: clean(r['Current Location']),
        contactDetails: clean(r['Contact Details']),
        resourceExpYears: parseNum(r['Resource Exp(Year)']),
    }))
}

function clean(v) {
    return String(v ?? '').trim()
}

function parseDate(v) {
    if (!v) return null
    if (v instanceof Date) return v
    // Excel serial number
    if (typeof v === 'number') {
        const d = XLSX.SSF.parse_date_code(v)
        if (d) return new Date(d.y, d.m - 1, d.d)
    }
    const parsed = new Date(v)
    return isNaN(parsed.getTime()) ? null : parsed
}

function parseNum(v) {
    const n = parseFloat(v)
    return isNaN(n) ? 0 : n
}
