// Address search and reverse geocoding for the enquiry form.
// Uses Photon (photon.komoot.io), a free OpenStreetMap geocoder that allows
// search-as-you-type. For production, swap these two functions for a keyed
// provider (Google Places, Mapbox or similar) without touching the UI.

const API = 'https://photon.komoot.io'

// Dubai emirate, coastal and inland communities: minLon, minLat, maxLon, maxLat
export const DUBAI_BBOX = [54.89, 24.74, 55.65, 25.36]
export const DUBAI_CENTER = [25.15, 55.25]

export const inDubai = (lat, lng) =>
  lng >= DUBAI_BBOX[0] && lng <= DUBAI_BBOX[2] && lat >= DUBAI_BBOX[1] && lat <= DUBAI_BBOX[3]

// Some OpenStreetMap entries only carry the Arabic name for the city.
const AR = /[\u0600-\u06FF]/
const en = (v) => (v && AR.test(v) ? (v.includes('دبي') ? 'Dubai' : '') : v)

const unique = (parts) => parts.filter((p, i) => p && parts.indexOf(p) === i)

// Turn a Photon feature into what the form needs: a short area name for the
// team and a fuller address line for the person to recognise.
function toPlace(feature) {
  const raw = feature.properties ?? {}
  const p = Object.fromEntries(Object.entries(raw).map(([k, v]) => [k, typeof v === 'string' ? en(v) : v]))
  const [lng, lat] = feature.geometry.coordinates
  const street = unique([p.housenumber, p.street]).join(' ')
  const area = p.district || p.locality || p.suburb || (p.type === 'city' ? '' : p.city) || p.name || ''
  const title = p.name || street || area || 'Pinned location'
  const detail = unique([p.name ? street : '', area !== title ? area : '', p.city || p.state])
    .filter((x) => x && x !== title)
    .join(', ')
  return {
    id: `${p.osm_type}${p.osm_id}`,
    title,
    detail,
    area: area || p.city || title,
    address: unique([title, detail]).filter(Boolean).join(', '),
    lat,
    lng,
  }
}

async function get(path, signal) {
  const res = await fetch(`${API}${path}`, { signal })
  if (!res.ok) throw new Error(`Geocoder responded ${res.status}`)
  const json = await res.json()
  return (json.features ?? []).map(toPlace)
}

export function searchPlaces(query, signal) {
  const q = encodeURIComponent(query.trim())
  return get(`/api/?q=${q}&limit=6&lang=en&bbox=${DUBAI_BBOX.join(',')}`, signal)
}

export async function reverseGeocode(lat, lng, signal) {
  const [place] = await get(`/reverse?lat=${lat}&lon=${lng}&lang=en&limit=1`, signal)
  const fallback = `${lat.toFixed(5)}, ${lng.toFixed(5)}`
  return place
    ? { ...place, lat, lng }
    : { id: 'pin', title: 'Pinned location', detail: fallback, area: 'Pinned location', address: fallback, lat, lng }
}

export function currentPosition() {
  return new Promise((resolve, reject) => {
    if (!('geolocation' in navigator)) {
      reject(new Error('unsupported'))
      return
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      (err) => reject(err),
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 },
    )
  })
}

export const mapsLink = (lat, lng) => `https://www.google.com/maps?q=${lat},${lng}`
