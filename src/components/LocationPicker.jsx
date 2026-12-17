import { useEffect, useId, useRef, useState } from 'react'
import { CircleAlert, LoaderCircle, LocateFixed, MapPin, MapPinned, Search, X } from 'lucide-react'
import 'leaflet/dist/leaflet.css'
import { currentPosition, inUAE, reverseGeocode, searchPlaces, UAE_CENTER } from '../lib/geo'

/* ---------- Map with a draggable pin (Leaflet, loaded on demand) ---------- */
function PinMap({ place, onPin }) {
  const box = useRef(null)
  const map = useRef(null)
  const marker = useRef(null)
  const L = useRef(null)
  const onPinRef = useRef(onPin)
  useEffect(() => {
    onPinRef.current = onPin
  }, [onPin])

  function setMarker(p) {
    const leaflet = L.current
    if (!leaflet || !map.current || !p) return
    if (!marker.current) {
      const icon = leaflet.divIcon({
        className: 'pin-icon',
        html: '<span class="pin-dot"></span>',
        iconSize: [36, 46],
        iconAnchor: [18, 44],
      })
      marker.current = leaflet.marker([p.lat, p.lng], { icon, draggable: true, keyboard: false }).addTo(map.current)
      marker.current.on('dragend', () => {
        const { lat, lng } = marker.current.getLatLng()
        onPinRef.current(lat, lng)
      })
    } else {
      marker.current.setLatLng([p.lat, p.lng])
    }
    map.current.flyTo([p.lat, p.lng], Math.max(map.current.getZoom(), 16), { duration: 0.6 })
  }

  useEffect(() => {
    let cancelled = false
    import('leaflet').then(({ default: leaflet }) => {
      if (cancelled || map.current) return
      L.current = leaflet
      map.current = leaflet
        .map(box.current, { zoomControl: true, attributionControl: true, scrollWheelZoom: false })
        .setView(place ? [place.lat, place.lng] : UAE_CENTER, place ? 16 : 9)
      leaflet
        // Standard OpenStreetMap tiles. For production traffic, use a keyed tile provider.
        .tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 19,
          attribution: '&copy; OpenStreetMap contributors',
        })
        .addTo(map.current)
      map.current.on('click', (e) => onPinRef.current(e.latlng.lat, e.latlng.lng))
      setMarker(place)
    })
    return () => {
      cancelled = true
      map.current?.remove()
      map.current = null
      marker.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    setMarker(place)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [place?.lat, place?.lng])

  return <div className="pin-map" ref={box} />
}

/* ---------- Location field: search, current location, pin on map ---------- */
export default function LocationPicker({ name = 'area', label, error, onChange, onBlur }) {
  const uid = useId()
  const [text, setText] = useState('')
  const [results, setResults] = useState([])
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(-1)
  const [searching, setSearching] = useState(false)
  const [locating, setLocating] = useState(false)
  const [place, setPlace] = useState(null)
  const [showMap, setShowMap] = useState(false)
  const [notice, setNotice] = useState('')
  const ctrl = useRef(null)
  const wrap = useRef(null)

  // Search as you type (debounced)
  useEffect(() => {
    const q = text.trim()
    if (place || q.length < 3) {
      setResults([])
      return
    }
    const t = setTimeout(async () => {
      ctrl.current?.abort()
      ctrl.current = new AbortController()
      setSearching(true)
      try {
        const found = await searchPlaces(q, ctrl.current.signal)
        setResults(found)
        setActive(-1)
        setOpen(true)
      } catch (e) {
        if (e.name !== 'AbortError') setResults([])
      } finally {
        setSearching(false)
      }
    }, 350)
    return () => clearTimeout(t)
  }, [text, place])

  // Close the suggestion list when clicking elsewhere
  useEffect(() => {
    const close = (e) => !wrap.current?.contains(e.target) && setOpen(false)
    document.addEventListener('pointerdown', close)
    return () => document.removeEventListener('pointerdown', close)
  }, [])

  const choose = (p, { fromPin = false } = {}) => {
    setPlace(p)
    setText(p.address)
    setOpen(false)
    setResults([])
    setShowMap(true)
    setNotice(
      inUAE(p.lat, p.lng)
        ? ''
        : 'This looks outside the UAE. Send the enquiry anyway and we will confirm whether we can cover it.',
    )
    onChange({ area: p.area, address: p.address, lat: p.lat, lng: p.lng })
    if (!fromPin) onBlur?.()
  }

  const pin = async (lat, lng) => {
    setLocating(true)
    try {
      choose(await reverseGeocode(lat, lng), { fromPin: true })
    } catch {
      const fallback = `${lat.toFixed(5)}, ${lng.toFixed(5)}`
      choose(
        { title: 'Pinned location', detail: fallback, area: 'Pinned location', address: fallback, lat, lng },
        { fromPin: true },
      )
    } finally {
      setLocating(false)
    }
  }

  const useMyLocation = async () => {
    setNotice('')
    setLocating(true)
    try {
      const { lat, lng } = await currentPosition()
      await pin(lat, lng)
      onBlur?.()
    } catch (e) {
      setLocating(false)
      setNotice(
        e?.code === 1
          ? 'Location access is turned off for this site. Search for your area instead, or allow location in your browser settings.'
          : 'We could not find your location. Search for your area instead.',
      )
    }
  }

  const clear = () => {
    setPlace(null)
    setText('')
    setNotice('')
    onChange({ area: '', address: '', lat: null, lng: null })
  }

  const onKey = (e) => {
    if (!open || !results.length) return
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive((i) => (i + 1) % results.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((i) => (i <= 0 ? results.length - 1 : i - 1))
    } else if (e.key === 'Enter' && active >= 0) {
      e.preventDefault()
      choose(results[active])
    } else if (e.key === 'Escape') {
      setOpen(false)
    }
  }

  const listId = `${uid}-list`
  const busy = searching || locating

  return (
    <div className={`field loc${error ? ' has-error' : ''}`} ref={wrap}>
      <div className="loc-label">
        <label htmlFor={`${uid}-input`}>{label}</label>
        <button type="button" className="loc-gps" onClick={useMyLocation} disabled={locating}>
          {locating ? (
            <LoaderCircle size={17} className="spin" aria-hidden="true" />
          ) : (
            <LocateFixed size={17} aria-hidden="true" />
          )}
          {locating ? 'Finding you' : 'Use my current location'}
        </button>
      </div>

      <div className={`loc-input${place ? ' is-set' : ''}`}>
        {place ? <MapPin size={19} aria-hidden="true" /> : <Search size={19} aria-hidden="true" />}
        <input
          id={`${uid}-input`}
          name={name}
          type="text"
          autoComplete="off"
          placeholder="Search building, street or community"
          role="combobox"
          aria-expanded={open && results.length > 0}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${uid}-err` : undefined}
          value={text}
          onChange={(e) => {
            const v = e.target.value
            setText(v)
            if (place) setPlace(null)
            // Free text still counts, in case search is unavailable
            onChange({ area: v, address: v, lat: null, lng: null })
          }}
          onFocus={() => results.length && setOpen(true)}
          onBlur={() => !place && onBlur?.()}
          onKeyDown={onKey}
        />
        {busy && !locating && <LoaderCircle size={18} className="spin loc-busy" aria-hidden="true" />}
        {text && !busy && (
          <button type="button" className="loc-clear" onClick={clear} aria-label="Clear location">
            <X size={17} aria-hidden="true" />
          </button>
        )}

        {open && results.length > 0 && (
          <ul className="loc-list" id={listId} role="listbox">
            {results.map((r, i) => (
              <li
                key={r.id + i}
                id={`${listId}-${i}`}
                role="option"
                aria-selected={i === active}
                className={i === active ? 'is-active' : ''}
                onPointerDown={(e) => {
                  e.preventDefault()
                  choose(r)
                }}
                onMouseEnter={() => setActive(i)}
              >
                <MapPin size={17} aria-hidden="true" />
                <span>
                  <b>{r.title}</b>
                  {r.detail && <small>{r.detail}</small>}
                </span>
              </li>
            ))}
          </ul>
        )}
        {open && !searching && text.trim().length >= 3 && results.length === 0 && !place && (
          <div className="loc-list loc-none">
            No matches in the UAE. Try a community or city name, such as Al Barsha or Al Majaz.
          </div>
        )}
      </div>

      {error ? (
        <p className="field-error" id={`${uid}-err`}>
          <CircleAlert size={16} aria-hidden="true" />
          {error}
        </p>
      ) : notice ? (
        <p className="loc-notice">
          <CircleAlert size={16} aria-hidden="true" />
          {notice}
        </p>
      ) : (
        !showMap && (
          <button type="button" className="loc-mapbtn" onClick={() => setShowMap(true)}>
            <MapPinned size={16} aria-hidden="true" />
            Or pick the spot on a map
          </button>
        )
      )}

      {showMap && (
        <div className="loc-map">
          <PinMap place={place} onPin={pin} />
          <p className="loc-map-hint">
            {place
              ? 'Drag the pin to your exact building if it is not quite right.'
              : 'Tap the map to drop a pin on your home.'}
          </p>
        </div>
      )}
    </div>
  )
}
