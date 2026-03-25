import React, { useEffect, useState } from 'react'

// City geocoordinates for common Indian cities
const CITY_COORDS = {
    'Bangalore': [12.9716, 77.5946],
    'Bengaluru': [12.9716, 77.5946],
    'Mumbai': [19.0760, 72.8777],
    'Delhi': [28.6139, 77.2090],
    'New Delhi': [28.6139, 77.2090],
    'Hyderabad': [17.3850, 78.4867],
    'Chennai': [13.0827, 80.2707],
    'Pune': [18.5204, 73.8567],
    'Kolkata': [22.5726, 88.3639],
    'Ahmedabad': [23.0225, 72.5714],
    'Noida': [28.5355, 77.3910],
    'Gurgaon': [28.4595, 77.0266],
    'Gurugram': [28.4595, 77.0266],
    'Chandigarh': [30.7333, 76.7794],
    'Jaipur': [26.9124, 75.7873],
    'Coimbatore': [11.0168, 76.9558],
    'Kochi': [9.9312, 76.2673],
    'Indore': [22.7196, 75.8577],
    'Bhopal': [23.2599, 77.4126],
    'Nagpur': [21.1458, 79.0882],
    'Surat': [21.1702, 72.8311],
    'Vadodara': [22.3072, 73.1812],
    'Lucknow': [26.8467, 80.9462],
    'Patna': [25.5941, 85.1376],
    'Bhubaneswar': [20.2961, 85.8245],
    'Visakhapatnam': [17.6868, 83.2185],
    'Mysuru': [12.2958, 76.6394],
    'Mysore': [12.2958, 76.6394],
    'Thiruvananthapuram': [8.5241, 76.9366],
}

function getBubbleColour(count) {
    if (count >= 15) return '#1E3A6E'
    if (count >= 10) return '#0D7EA8'
    if (count >= 5) return '#22C55E'
    return '#F59E0B'
}

function getBubbleRadius(count) {
    return Math.max(16, Math.min(50, count * 2.8))
}

export default function LocationMap({ locationCounts }) {
    const [MapComponents, setMapComponents] = useState(null)

    useEffect(() => {
        // Dynamically import react-leaflet to avoid SSR issues
        Promise.all([
            import('react-leaflet'),
            import('leaflet')
        ]).then(([rl, L]) => {
            // Fix default icon paths
            delete L.default.Icon.Default.prototype._getIconUrl
            L.default.Icon.Default.mergeOptions({
                iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
                iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
                shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
            })
            setMapComponents(rl)
        })
    }, [])

    const resolvedLocations = locationCounts.map(({ city, count }) => {
        // Try exact match first, then case-insensitive
        const coords = CITY_COORDS[city] ||
            CITY_COORDS[Object.keys(CITY_COORDS).find(k => k.toLowerCase() === city.toLowerCase())]
        return coords ? { city, count, lat: coords[0], lng: coords[1] } : null
    }).filter(Boolean)

    return (
        <div className="section-card">
            <div className="section-title">
                <span className="section-title-accent" />
                Resource Locations
            </div>

            {!MapComponents ? (
                <div className="flex-center" style={{ height: 340 }}>
                    <div style={{ textAlign: 'center', color: '#64748B' }}>
                        <div className="spinner" style={{ margin: '0 auto 12px' }} />
                        <div>Loading map…</div>
                    </div>
                </div>
            ) : (
                <MapInner
                    MapComponents={MapComponents}
                    resolvedLocations={resolvedLocations}
                />
            )}

            {/* Location list below map */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
                {locationCounts.map(({ city, count }) => (
                    <span key={city} style={{
                        background: '#EFF6FB', border: '1px solid #CBD5E1',
                        borderRadius: 99, padding: '3px 10px',
                        fontSize: 11, fontWeight: 600, color: '#334155'
                    }}>
                        {city} <span style={{ color: '#0D7EA8' }}>{count}</span>
                    </span>
                ))}
            </div>
        </div>
    )
}

function MapInner({ MapComponents, resolvedLocations }) {
    const { MapContainer, TileLayer, CircleMarker, Tooltip } = MapComponents

    return (
        <div className="map-container">
            <MapContainer
                center={[20.5937, 78.9629]}
                zoom={5}
                style={{ height: '100%', width: '100%' }}
                scrollWheelZoom={false}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {resolvedLocations.map(({ city, count, lat, lng }) => (
                    <CircleMarker
                        key={city}
                        center={[lat, lng]}
                        radius={getBubbleRadius(count)}
                        pathOptions={{
                            color: '#fff',
                            weight: 2,
                            fillColor: getBubbleColour(count),
                            fillOpacity: 0.85,
                        }}
                    >
                        <Tooltip permanent={count >= 6} direction="top">
                            <strong>{city}</strong>: {count} resource{count !== 1 ? 's' : ''}
                        </Tooltip>
                    </CircleMarker>
                ))}
            </MapContainer>
        </div>
    )
}
