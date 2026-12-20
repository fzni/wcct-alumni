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

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <div>
        <h1 className="font-serif text-3xl font-bold text-navy-900">
          Mentoring &amp; Career Help
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Connect with experienced WCCT alumni volunteering to guide cadets and junior graduates
          across Army, Engineering, Software, Agriculture, Business, and Abroad Studies.
        </p>
      </div>

      {/* Field Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {fields.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setSelectedField(f)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition ${
              selectedField === f
                ? 'bg-navy-900 text-gold-400'
                : 'bg-white border border-slate-300 text-slate-700 hover:border-navy-700'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Mentor Cards */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filteredMentors.map((m) => (
            <div
              key={m.id}
              className={`bg-white rounded-2xl p-5 border shadow-xs transition flex flex-col justify-between ${
                preferredMentor?.id === m.id
                  ? 'border-gold-500 ring-2 ring-gold-400/40'
                  : 'border-slate-200'
              }`}
            >
              <div>
                <div className="flex items-start gap-3">
                  <Avatar name={m.full_name} photoUrl={m.photo_url} size="md" />
                  <div className="min-w-0">
                    <h3 className="font-semibold text-sm text-navy-900">{m.full_name}</h3>
                    <div className="text-xs text-gold-600 font-medium">
                      Batch {m.batch_year} • {m.mentor_field || m.profession}
                    </div>
                  </div>
                </div>
                <div className="mt-3 space-y-1 text-xs text-slate-600">
                  {m.organisation && (
                    <div className="flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5 text-gold-600" />
                      <span>
                        {m.designation ? `${m.designation}, ` : ''}
                        {m.organisation}
                      </span>
                    </div>
                  )}
                  {(m.city || m.country) && (
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-gold-600" />
                      <span>{[m.city, m.country].filter(Boolean).join(', ')}</span>
                    </div>
                  )}
                </div>
                {m.bio && <p className="mt-2.5 text-xs text-slate-600 line-clamp-3">{m.bio}</p>}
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
                className="mt-4 w-full py-2 rounded-lg bg-slate-100 hover:bg-gold-100 text-navy-900 text-xs font-semibold flex items-center justify-center gap-1.5 transition"
              >
                <UserCheck className="w-3.5 h-3.5 text-gold-600" />
                {preferredMentor?.id === m.id ? 'Selected for Request' : 'Request Mentorship'}
              </button>
            </div>
          ))}
          {filteredMentors.length === 0 && (
            <div className="sm:col-span-2 bg-white rounded-2xl p-8 border border-slate-200 text-center text-sm text-slate-500">
              No mentors listed in this specific field yet. You can still submit a general request
              using the form.
            </div>
          )}
        </div>

        {/* Request Help Form */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs sticky top-24">
          {done ? (
            <div className="text-center py-6 space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h3 className="font-semibold text-lg text-navy-900">Mentoring Request Sent</h3>
              <p className="text-xs text-slate-600">
                Our Mentoring Coordinator will connect you with an appropriate alumnus mentor.
              </p>
              <button
                onClick={() => {
                  setDone(false)
                  setPreferredMentor(null)
                }}
                className="px-4 py-2 bg-navy-900 text-white rounded-lg text-xs font-medium"
              >
                New Request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5">
              <h2 className="font-serif text-xl font-bold text-navy-900">Request Career Help</h2>
              {preferredMentor && (
                <div className="text-xs bg-gold-100 text-navy-900 px-3 py-2 rounded-lg flex items-center justify-between">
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
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Your Name *
                </label>
                <input
                  required
                  type="text"
                  value={form.mentee_name}
                  onChange={(e) => setForm({ ...form, mentee_name: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Batch / Current Class
                  </label>
                  <input
                    type="text"
                    value={form.batch_year}
                    onChange={(e) => setForm({ ...form, batch_year: e.target.value })}
                    placeholder="e.g. 2024"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Phone / WhatsApp
                  </label>
                  <input
                    type="text"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Email *</label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Field of Guidance *
                </label>
                <select
                  value={form.field}
                  onChange={(e) => setForm({ ...form, field: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
                >
                  {MENTOR_FIELDS.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  What guidance do you need? *
                </label>
                <textarea
                  required
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share your goals, target university/exam, or questions..."
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-2.5 rounded-xl bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold transition"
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
