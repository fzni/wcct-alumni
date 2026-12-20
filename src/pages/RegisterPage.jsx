import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, Upload } from 'lucide-react'
import { MENTOR_FIELDS, PROFESSIONS } from '../data/seedData'
import { submitRegistration } from '../lib/dataService'

export default function RegisterPage() {
  const [form, setForm] = useState({
    full_name: '',
    batch_year: '',
    class_section: '',
    roll_no: '',
    profession: PROFESSIONS[0],
    custom_profession: '',
    organisation: '',
    designation: '',
    city: '',
    country: 'Pakistan',
    phone: '',
    email: '',
    bio: '',
    willing_to_mentor: false,
    mentor_field: MENTOR_FIELDS[0],
    consent_show_profile: true,
    consent_show_phone: false,
    consent_show_email: false,
    website_hp: '', // honeypot
  })
  const [photoFile, setPhotoFile] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (form.website_hp.trim() !== '') {
      setSubmitted(true)
      return
    }

    const finalProfession =
      form.profession === 'Other' ? form.custom_profession.trim() || 'Other' : form.profession

    setSubmitting(true)
    try {
      await submitRegistration(
        {
          ...form,
          profession: finalProfession,
        },
        photoFile
      )
      setSubmitted(true)
    } catch (err) {
      setError(err.message || 'Failed to submit registration. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16">
        <div className="bg-white rounded-xl p-8 border border-slate-200 text-center space-y-4">
          <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
          <h1 className="font-serif text-2xl font-bold text-navy-900">
            Registration Submitted
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            Your profile is saved as <strong>Pending Approval</strong>. Once verified by a Batch
            Coordinator, it will appear in the Alumni Directory according to your consent settings.
          </p>
          <div className="pt-2 flex justify-center gap-3">
            <Link
              to="/directory"
              className="px-4 py-2 rounded-lg bg-navy-900 text-white text-sm font-medium"
            >
              Browse Directory
            </Link>
            <Link
              to="/"
              className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 text-sm font-medium"
            >
              Home
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-bold text-navy-900">
          Register / Update Alumni Profile
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Takes about 2 minutes. Submissions are reviewed before appearing publicly.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl p-6 sm:p-8 border border-slate-200 space-y-8"
      >
        {/* Honeypot */}
        <div className="hidden" aria-hidden="true">
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={form.website_hp}
            onChange={(e) => setForm({ ...form, website_hp: e.target.value })}
          />
        </div>

        {/* Section 1 */}
        <div className="space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-navy-900 border-b border-slate-200 pb-2">
            1. Personal &amp; Batch Details
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-700 mb-1">Full Name *</label>
              <input
                required
                type="text"
                value={form.full_name}
                onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                placeholder="e.g. Capt. Bilal Ahmed"
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-navy-900/20 focus:border-navy-900"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Batch / Passing-Out Year *
              </label>
              <input
                required
                type="text"
                value={form.batch_year}
                onChange={(e) => setForm({ ...form, batch_year: e.target.value })}
                placeholder="e.g. 2012"
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Wing / Class / Section *
              </label>
              <input
                required
                type="text"
                value={form.class_section}
                onChange={(e) => setForm({ ...form, class_section: e.target.value })}
                placeholder="e.g. Jinnah Wing - A"
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Cadet / Roll No (Optional)
              </label>
              <input
                type="text"
                value={form.roll_no}
                onChange={(e) => setForm({ ...form, roll_no: e.target.value })}
                placeholder="e.g. 2941"
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Profile Photo (Optional)
              </label>
              <label className="flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 cursor-pointer text-xs text-slate-600 truncate">
                <Upload className="w-4 h-4 text-slate-500 shrink-0" />
                <span className="truncate">{photoFile ? photoFile.name : 'Upload photo...'}</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => setPhotoFile(e.target.files?.[0] || null)}
                />
              </label>
            </div>
          </div>
        </div>

        {/* Section 2 */}
        <div className="space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-navy-900 border-b border-slate-200 pb-2">
            2. Profession &amp; Contact
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Profession / Industry *
              </label>
              <select
                value={form.profession}
                onChange={(e) => setForm({ ...form, profession: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm bg-white"
              >
                {PROFESSIONS.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            {form.profession === 'Other' && (
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Specify Profession *
                </label>
                <input
                  required
                  type="text"
                  value={form.custom_profession}
                  onChange={(e) => setForm({ ...form, custom_profession: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Organisation / Company
              </label>
              <input
                type="text"
                value={form.organisation}
                onChange={(e) => setForm({ ...form, organisation: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Designation / Role
              </label>
              <input
                type="text"
                value={form.designation}
                onChange={(e) => setForm({ ...form, designation: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">City *</label>
              <input
                required
                type="text"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Country *</label>
              <input
                required
                type="text"
                value={form.country}
                onChange={(e) => setForm({ ...form, country: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Phone / WhatsApp *
              </label>
              <input
                required
                type="text"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+92 300 1234567"
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Email *</label>
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Short Bio / Achievement (Optional)
              </label>
              <textarea
                rows={3}
                value={form.bio}
                onChange={(e) => setForm({ ...form, bio: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
              />
            </div>
          </div>
        </div>

        {/* Section 3 */}
        <div className="space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-navy-900 border-b border-slate-200 pb-2">
            3. Mentoring &amp; Privacy Consent
          </h2>

          <label className="flex items-center gap-2.5 cursor-pointer text-sm text-navy-900 font-medium">
            <input
              type="checkbox"
              checked={form.willing_to_mentor}
              onChange={(e) => setForm({ ...form, willing_to_mentor: e.target.checked })}
              className="rounded text-navy-900"
            />
            I am willing to mentor cadets or junior alumni
          </label>

          {form.willing_to_mentor && (
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Mentoring Field
              </label>
              <select
                value={form.mentor_field}
                onChange={(e) => setForm({ ...form, mentor_field: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm bg-white"
              >
                {MENTOR_FIELDS.map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2.5 text-xs sm:text-sm text-slate-700">
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={form.consent_show_profile}
                onChange={(e) => setForm({ ...form, consent_show_profile: e.target.checked })}
                className="mt-0.5 rounded text-navy-900"
              />
              <span>Show my profile in the public Alumni Directory.</span>
            </label>
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={form.consent_show_phone}
                onChange={(e) => setForm({ ...form, consent_show_phone: e.target.checked })}
                className="mt-0.5 rounded text-navy-900"
              />
              <span>Show my phone/WhatsApp publicly (unchecked = Contact via Admin).</span>
            </label>
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={form.consent_show_email}
                onChange={(e) => setForm({ ...form, consent_show_email: e.target.checked })}
                className="mt-0.5 rounded text-navy-900"
              />
              <span>Show my email address publicly (unchecked = Contact via Admin).</span>
            </label>
          </div>
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="w-full py-3 rounded-lg bg-navy-900 hover:bg-navy-800 text-white font-medium text-sm transition disabled:opacity-60"
        >
          {submitting ? 'Submitting...' : 'Submit Registration'}
        </button>
      </form>
    </div>
  )
}
