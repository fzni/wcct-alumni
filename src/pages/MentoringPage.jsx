import { useEffect, useMemo, useState } from 'react'
import { UserCheck, MapPin, Building2, CheckCircle2 } from 'lucide-react'
import { getPublicAlumni, submitMentoringRequest } from '../lib/dataService'
import { MENTOR_FIELDS } from '../data/seedData'
import Avatar from '../components/Avatar'

export default function MentoringPage() {
  const [mentors, setMentors] = useState([])
  const [selectedField, setSelectedField] = useState('All')
  const [preferredMentor, setPreferredMentor] = useState(null)
  const [form, setForm] = useState({
    mentee_name: '',
    batch_year: '',
    email: '',
    phone: '',
    field: MENTOR_FIELDS[0],
    message: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)

  useEffect(() => {
    getPublicAlumni()
      .then((list) => setMentors(list.filter((a) => a.willing_to_mentor)))
      .catch(() => {})
  }, [])

  const fields = useMemo(() => {
    const set = new Set(MENTOR_FIELDS)
    mentors.forEach((m) => {
      if (m.mentor_field) set.add(m.mentor_field)
    })
    return ['All', ...Array.from(set)]
  }, [mentors])

  const filteredMentors = useMemo(() => {
    if (selectedField === 'All') return mentors
    return mentors.filter((m) => m.mentor_field === selectedField)
  }, [mentors, selectedField])

  async function handleSubmit(e) {
    e.preventDefault()
    setSubmitting(true)
    try {
      await submitMentoringRequest({
        ...form,
        preferred_mentor_id: preferredMentor?.id || null,
      })
      setDone(true)
    } finally {
      setSubmitting(false)
    }
  }

  const inputClass =
    'w-full min-h-[48px] rounded-md border border-[#E5DFD3] px-3.5 py-2.5 text-base text-[#1E242B] bg-white'

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#0A192F]">
          Mentoring &amp; Career Help
        </h1>
        <div className="w-12 h-0.5 bg-[#B89347] my-3" />
        <p className="text-base text-[#525C68]">
          Connect with experienced WCCT alumni volunteering to guide cadets and junior graduates.
        </p>
      </div>

      {/* Field Filter Pills */}
      <div className="flex flex-wrap gap-2.5">
        {fields.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setSelectedField(f)}
            className={`min-h-[44px] px-4 py-2 rounded-md text-sm font-medium transition ${
              selectedField === f
                ? 'bg-[#0A192F] text-white'
                : 'bg-white border border-[#E5DFD3] text-[#1E242B] hover:border-[#B89347]'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {filteredMentors.map((m) => (
            <div
              key={m.id}
              className={`group bg-white rounded-md p-6 border border-t-2 border-t-[#B89347] transition flex flex-col justify-between ${
                preferredMentor?.id === m.id
                  ? 'border-[#B89347] ring-2 ring-[#B89347]/30'
                  : 'border-[#E5DFD3]'
              }`}
            >
              <div>
                <div className="flex items-start gap-3">
                  <Avatar name={m.full_name} photoUrl={m.photo_url} size="md" />
                  <div className="min-w-0">
                    <h3 className="font-serif font-bold text-base text-[#0A192F]">{m.full_name}</h3>
                    <div className="text-xs text-[#9E7C37] font-semibold mt-0.5">
                      Batch {m.batch_year} • {m.mentor_field || m.profession}
                    </div>
                  </div>
                </div>
                <div className="mt-4 space-y-1.5 text-sm text-[#525C68]">
                  {m.organisation && (
                    <div className="flex items-start gap-2">
                      <Building2 className="w-4 h-4 text-[#B89347] shrink-0 mt-1" />
                      <span>
                        {m.designation ? `${m.designation}, ` : ''}
                        {m.organisation}
                      </span>
                    </div>
                  )}
                  {(m.city || m.country) && (
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-[#B89347] shrink-0 mt-1" />
                      <span>{[m.city, m.country].filter(Boolean).join(', ')}</span>
                    </div>
                  )}
                </div>
                {m.bio && <p className="mt-3 text-sm text-[#525C68]">{m.bio}</p>}
              </div>

              <button
                type="button"
                onClick={() => {
                  setPreferredMentor(m)
                  setForm((prev) => ({
                    ...prev,
                    field: m.mentor_field || prev.field,
                  }))
                  setDone(false)
                }}
                className="mt-5 w-full min-h-[48px] py-2.5 rounded-md bg-[#FAF8F4] hover:bg-[#F5EFE0] border border-[#E5DFD3] text-[#0A192F] text-sm font-semibold flex items-center justify-center gap-2 transition"
              >
                <UserCheck className="w-4 h-4 text-[#B89347]" />
                {preferredMentor?.id === m.id ? 'Selected for Request' : 'Request Mentorship'}
              </button>
            </div>
          ))}
        </div>

        {/* Request Form */}
        <div className="bg-white rounded-md p-6 border border-[#E5DFD3] border-t-2 border-t-[#B89347] lg:sticky lg:top-24">
          {done ? (
            <div className="text-center py-6 space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-700 mx-auto" />
              <h3 className="font-serif font-bold text-xl text-[#0A192F]">
                Mentoring Request Sent
              </h3>
              <p className="text-sm text-[#525C68]">
                Our Mentoring Coordinator will connect you with an appropriate alumnus mentor.
              </p>
              <button
                onClick={() => {
                  setDone(false)
                  setPreferredMentor(null)
                }}
                className="min-h-[48px] px-5 py-2.5 bg-[#0A192F] text-white rounded-md text-sm font-semibold"
              >
                New Request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-serif text-xl font-bold text-[#0A192F]">Request Career Help</h2>
              {preferredMentor && (
                <div className="text-sm bg-[#F5EFE0] text-[#0A192F] px-3.5 py-2.5 rounded-md flex items-center justify-between">
                  <span>
                    Mentor: <strong>{preferredMentor.full_name}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => setPreferredMentor(null)}
                    className="underline font-semibold"
                  >
                    Clear
                  </button>
                </div>
              )}

              <div>
                <label className="block text-sm font-semibold text-[#1E242B] mb-1.5">
                  Your Name *
                </label>
                <input
                  required
                  type="text"
                  value={form.mentee_name}
                  onChange={(e) => setForm({ ...form, mentee_name: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#1E242B] mb-1.5">
                  Batch / Current Class
                </label>
                <input
                  type="text"
                  value={form.batch_year}
                  onChange={(e) => setForm({ ...form, batch_year: e.target.value })}
                  placeholder="e.g. 2024"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#1E242B] mb-1.5">
                  Phone / WhatsApp
                </label>
                <input
                  type="text"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#1E242B] mb-1.5">Email *</label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#1E242B] mb-1.5">
                  Field of Guidance *
                </label>
                <select
                  value={form.field}
                  onChange={(e) => setForm({ ...form, field: e.target.value })}
                  className={inputClass}
                >
                  {MENTOR_FIELDS.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#1E242B] mb-1.5">
                  What guidance do you need? *
                </label>
                <textarea
                  required
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full rounded-md border border-[#E5DFD3] px-3.5 py-2.5 text-base text-[#1E242B]"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full min-h-[48px] py-3 rounded-md bg-[#B89347] hover:bg-[#9E7C37] text-white text-base font-semibold transition"
              >
                {submitting ? 'Submitting...' : 'Submit Mentoring Request'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
