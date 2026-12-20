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
      <div className="mb-8">
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#0A192F]">
          Alumni Directory
        </h1>
        <div className="w-12 h-0.5 bg-[#B89347] my-3" />
        <p className="text-base text-[#525C68]">
          Search verified WCCT alumni. Direct phone and email are only shown when consented.
        </p>
      </div>

      {/* Search & Collapsible Mobile Filters */}
      <div className="bg-white rounded-md p-4 sm:p-5 border border-[#E5DFD3] mb-8 space-y-3">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-[#525C68] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search alumni by name..."
              className="w-full min-h-[48px] pl-11 pr-4 py-2.5 rounded-md border border-[#E5DFD3] text-base text-[#1E242B] focus:outline-none focus:ring-2 focus:ring-[#B89347]/40 focus:border-[#B89347]"
            />
          </div>

          <button
            type="button"
            onClick={() => setShowFilters((v) => !v)}
            className="md:hidden min-h-[48px] w-full px-4 py-2.5 rounded-md border border-[#E5DFD3] bg-[#FAF8F4] text-sm font-semibold text-[#0A192F] inline-flex items-center justify-center gap-2"
          >
            <SlidersHorizontal className="w-4 h-4 text-[#B89347]" />
            Filter Alumni (Batch, Profession, City){' '}
            {activeFilterCount > 0 ? `• ${activeFilterCount}` : ''}
          </button>

          <label className="min-h-[48px] inline-flex items-center gap-2.5 px-4 py-2.5 rounded-md border border-[#E5DFD3] bg-[#FAF8F4] text-sm font-medium text-[#1E242B] cursor-pointer select-none">
            <input
              type="checkbox"
              checked={mentorOnly}
              onChange={(e) => setMentorOnly(e.target.checked)}
              className="w-4 h-4 rounded text-[#0A192F]"
            />
            Willing to Mentor
          </label>
        </div>

        <div
          className={`${showFilters ? 'grid' : 'hidden'} md:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-1`}
        >
          <select
            value={batch}
            onChange={(e) => setBatch(e.target.value)}
            className="min-h-[48px] rounded-md border border-[#E5DFD3] px-3 py-2 text-sm bg-white text-[#1E242B]"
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
            className="min-h-[48px] rounded-md border border-[#E5DFD3] px-3 py-2 text-sm bg-white text-[#1E242B]"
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
            className="min-h-[48px] rounded-md border border-[#E5DFD3] px-3 py-2 text-sm bg-white text-[#1E242B]"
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
            className="min-h-[48px] rounded-md border border-[#E5DFD3] px-3 py-2 text-sm bg-white text-[#1E242B]"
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
            className="min-h-[48px] rounded-md border border-[#E5DFD3] px-3 py-2 text-sm bg-white text-[#1E242B]"
          >
            <option value="">All Organisations</option>
            {filterOptions.organisations.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center justify-between text-sm text-[#525C68] pt-1">
          <span>
            Showing <strong className="text-[#0A192F]">{filtered.length}</strong> of{' '}
            {alumni.length} profiles
          </span>
          {(search || activeFilterCount > 0) && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1 text-[#9E7C37] font-semibold hover:underline"
            >
              <X className="w-4 h-4" /> Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Results */}
      {loading ? (
        <div className="text-center py-16 text-[#525C68] text-base">Loading directory...</div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-14 bg-white rounded-md border border-[#E5DFD3]">
          <p className="text-[#525C68] text-base">No alumni matched your search or filters.</p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-4 min-h-[48px] px-6 py-2.5 bg-[#0A192F] text-white rounded-md text-sm font-semibold"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((a) => {
            const showPhone = Boolean(a.consent_show_phone && a.phone)
            const showEmail = Boolean(a.consent_show_email && a.email)
            const hasDirectContact = showPhone || showEmail

            return (
              <div
                key={a.id}
                className="group bg-white rounded-md p-6 border border-[#E5DFD3] border-t-2 border-t-[#B89347] hover:shadow-md transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start gap-3.5">
                    <Avatar name={a.full_name} photoUrl={a.photo_url} size="md" />
                    <div className="min-w-0 flex-1">
                      <h3 className="font-serif font-bold text-lg text-[#0A192F] leading-snug">
                        {a.full_name}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2 mt-1">
                        <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-[#F5EFE0] text-[#9E7C37]">
                          Batch {a.batch_year}
                        </span>
                        {a.willing_to_mentor && (
                          <span className="text-xs font-medium px-2.5 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">
                            Verified Mentor
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 space-y-2 text-sm text-[#1E242B]">
                    <div className="flex items-start gap-2.5">
                      <Briefcase className="w-4 h-4 text-[#B89347] shrink-0 mt-1" />
                      <span>
                        {a.designation ? `${a.designation} • ` : ''}
                        {a.profession}
                      </span>
                    </div>
                    {a.organisation && (
                      <div className="flex items-start gap-2.5">
                        <Building2 className="w-4 h-4 text-[#B89347] shrink-0 mt-1" />
                        <span>{a.organisation}</span>
                      </div>
                    )}
                    {(a.city || a.country) && (
                      <div className="flex items-start gap-2.5">
                        <MapPin className="w-4 h-4 text-[#B89347] shrink-0 mt-1" />
                        <span>{[a.city, a.country].filter(Boolean).join(', ')}</span>
                      </div>
                    )}
                  </div>

                  {a.bio && (
                    <p className="mt-3.5 text-sm text-[#525C68] leading-relaxed">{a.bio}</p>
                  )}
                </div>

                <div className="mt-5 pt-4 border-t border-[#E5DFD3]">
                  {hasDirectContact ? (
                    <div className="space-y-2 text-sm">
                      {showPhone && (
                        <a
                          href={`tel:${a.phone}`}
                          className="flex items-center gap-2 text-[#0A192F] hover:underline font-medium"
                        >
                          <Phone className="w-4 h-4 text-[#B89347]" /> {a.phone}
                        </a>
                      )}
                      {showEmail && (
                        <a
                          href={`mailto:${a.email}`}
                          className="flex items-center gap-2 text-[#0A192F] hover:underline font-medium break-all"
                        >
                          <Mail className="w-4 h-4 text-[#B89347] shrink-0" /> {a.email}
                        </a>
                      )}
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setContactTarget(a)}
                      className="w-full min-h-[48px] py-2.5 px-4 rounded-md bg-[#FAF8F4] hover:bg-[#F5EFE0] border border-[#E5DFD3] text-[#0A192F] text-sm font-semibold transition"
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
