import { useEffect, useMemo, useState } from 'react'
import {
  Search,
  MapPin,
  Briefcase,
  Building2,
  Phone,
  Mail,
  SlidersHorizontal,
  X,
} from 'lucide-react'
import { getPublicAlumni } from '../lib/dataService'
import Avatar from '../components/Avatar'
import ContactAdminModal from '../components/ContactAdminModal'

export default function DirectoryPage() {
  const [alumni, setAlumni] = useState([])
  const [loading, setLoading] = useState(true)
  const [showFilters, setShowFilters] = useState(false)
  const [search, setSearch] = useState('')
  const [batch, setBatch] = useState('')
  const [profession, setProfession] = useState('')
  const [city, setCity] = useState('')
  const [country, setCountry] = useState('')
  const [organisation, setOrganisation] = useState('')
  const [mentorOnly, setMentorOnly] = useState(false)
  const [contactTarget, setContactTarget] = useState(null)

  useEffect(() => {
    getPublicAlumni()
      .then(setAlumni)
      .finally(() => setLoading(false))
  }, [])

  const filterOptions = useMemo(() => {
    const uniq = (arr) => [...new Set(arr.filter(Boolean))].sort()
    return {
      batches: uniq(alumni.map((a) => a.batch_year)).sort((a, b) => b.localeCompare(a)),
      professions: uniq(alumni.map((a) => a.profession)),
      cities: uniq(alumni.map((a) => a.city)),
      countries: uniq(alumni.map((a) => a.country)),
      organisations: uniq(alumni.map((a) => a.organisation)),
    }
  }, [alumni])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return alumni.filter((a) => {
      if (q && !a.full_name.toLowerCase().includes(q)) return false
      if (batch && a.batch_year !== batch) return false
      if (profession && a.profession !== profession) return false
      if (city && a.city !== city) return false
      if (country && a.country !== country) return false
      if (organisation && a.organisation !== organisation) return false
      if (mentorOnly && !a.willing_to_mentor) return false
      return true
    })
  }, [alumni, search, batch, profession, city, country, organisation, mentorOnly])

  function clearFilters() {
    setSearch('')
    setBatch('')
    setProfession('')
    setCity('')
    setCountry('')
    setOrganisation('')
    setMentorOnly(false)
  }

  const activeFilterCount = [batch, profession, city, country, organisation, mentorOnly].filter(
    Boolean
  ).length

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-6">
        <h1 className="font-serif text-3xl font-bold text-navy-900">Alumni Directory</h1>
        <p className="mt-1 text-sm text-slate-600">
          Search verified WCCT alumni. Direct phone and email are only shown when consented.
        </p>
      </div>

      {/* Clean Search & Filter Bar */}
      <div className="bg-white rounded-xl p-4 border border-slate-200 mb-6 space-y-3">
        <div className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by alumni name..."
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-navy-900/20 focus:border-navy-900"
            />
          </div>

          <button
            type="button"
            onClick={() => setShowFilters((v) => !v)}
            className="sm:hidden inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-slate-300 text-sm font-medium text-slate-700"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters {activeFilterCount > 0 ? `(${activeFilterCount})` : ''}
          </button>

          <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-300 bg-slate-50 text-sm text-slate-700 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={mentorOnly}
              onChange={(e) => setMentorOnly(e.target.checked)}
              className="rounded text-navy-900"
            />
            Willing to Mentor
          </label>
        </div>

        <div
          className={`${showFilters ? 'grid' : 'hidden'} sm:grid grid-cols-2 lg:grid-cols-5 gap-2.5 pt-1`}
        >
          <select
            value={batch}
            onChange={(e) => setBatch(e.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-2 text-xs sm:text-sm bg-white"
          >
            <option value="">All Batches</option>
            {filterOptions.batches.map((b) => (
              <option key={b} value={b}>
                Batch {b}
              </option>
            ))}
          </select>

          <select
            value={profession}
            onChange={(e) => setProfession(e.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-2 text-xs sm:text-sm bg-white"
          >
            <option value="">All Professions</option>
            {filterOptions.professions.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>

          <select
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-2 text-xs sm:text-sm bg-white"
          >
            <option value="">All Countries</option>
            {filterOptions.countries.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-2 text-xs sm:text-sm bg-white"
          >
            <option value="">All Cities</option>
            {filterOptions.cities.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <select
            value={organisation}
            onChange={(e) => setOrganisation(e.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-2 text-xs sm:text-sm bg-white col-span-2 lg:col-span-1"
          >
            <option value="">All Organisations</option>
            {filterOptions.organisations.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
          <span>
            Showing <strong>{filtered.length}</strong> of {alumni.length} profiles
          </span>
          {(search || activeFilterCount > 0) && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1 text-navy-800 font-medium hover:underline"
            >
              <X className="w-3.5 h-3.5" /> Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Results */}
      {loading ? (
        <div className="text-center py-16 text-slate-500 text-sm">Loading directory...</div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-14 bg-white rounded-xl border border-slate-200">
          <p className="text-slate-600 text-sm">No alumni matched your search or filters.</p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-3 px-4 py-2 bg-navy-900 text-white rounded-lg text-xs font-medium"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((a) => {
            const showPhone = Boolean(a.consent_show_phone && a.phone)
            const showEmail = Boolean(a.consent_show_email && a.email)
            const hasDirectContact = showPhone || showEmail

            return (
              <div
                key={a.id}
                className="bg-white rounded-xl p-5 border border-slate-200 hover:border-slate-300 transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start gap-3">
                    <Avatar name={a.full_name} photoUrl={a.photo_url} size="md" />
                    <div className="min-w-0 flex-1">
                      <h3 className="font-semibold text-base text-navy-900 leading-snug">
                        {a.full_name}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2 mt-0.5 text-xs text-slate-500">
                        <span className="font-medium text-gold-600">Batch {a.batch_year}</span>
                        {a.willing_to_mentor && (
                          <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded text-[11px] font-medium">
                            Mentor
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="mt-3.5 space-y-1.5 text-xs text-slate-600">
                    <div className="flex items-center gap-2">
                      <Briefcase className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">
                        {a.designation ? `${a.designation} • ` : ''}
                        {a.profession}
                      </span>
                    </div>
                    {a.organisation && (
                      <div className="flex items-center gap-2">
                        <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="truncate">{a.organisation}</span>
                      </div>
                    )}
                    {(a.city || a.country) && (
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="truncate">
                          {[a.city, a.country].filter(Boolean).join(', ')}
                        </span>
                      </div>
                    )}
                  </div>

                  {a.bio && (
                    <p className="mt-3 text-xs text-slate-600 leading-relaxed line-clamp-2">
                      {a.bio}
                    </p>
                  )}
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100">
                  {hasDirectContact ? (
                    <div className="space-y-1 text-xs">
                      {showPhone && (
                        <a
                          href={`tel:${a.phone}`}
                          className="flex items-center gap-2 text-navy-800 hover:underline font-medium"
                        >
                          <Phone className="w-3.5 h-3.5 text-slate-400" /> {a.phone}
                        </a>
                      )}
                      {showEmail && (
                        <a
                          href={`mailto:${a.email}`}
                          className="flex items-center gap-2 text-navy-800 hover:underline font-medium truncate"
                        >
                          <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" /> {a.email}
                        </a>
                      )}
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setContactTarget(a)}
                      className="w-full py-2 px-3 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 text-navy-900 text-xs font-medium transition"
                    >
                      Contact via Admin
                    </button>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}

      <ContactAdminModal alumnus={contactTarget} onClose={() => setContactTarget(null)} />
    </div>
  )
}
