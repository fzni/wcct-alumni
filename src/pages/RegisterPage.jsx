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
    website_hp: '',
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
      await submitRegistration({ ...form, profession: finalProfession }, photoFile)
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
        <div className="bg-white rounded-md p-8 border border-[#E5DFD3] border-t-2 border-t-[#B89347] text-center space-y-4">
          <CheckCircle2 className="w-14 h-14 text-emerald-700 mx-auto" />
          <h1 className="font-serif text-2xl font-bold text-[#0A192F]">
            Registration Submitted
          </h1>
          <p className="text-base text-[#525C68] leading-relaxed">
            Your profile has been saved as <strong>Pending Approval</strong>. Once verified by a
            Batch Coordinator, it will appear in the Alumni Directory according to your consent
            settings.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row justify-center gap-3">
            <Link
              to="/directory"
              className="min-h-[48px] px-6 py-2.5 rounded-md bg-[#0A192F] text-white text-sm font-semibold inline-flex items-center justify-center"
            >
              Browse Directory
            </Link>
            <Link
              to="/"
              className="min-h-[48px] px-6 py-2.5 rounded-md border border-[#E5DFD3] text-[#1E242B] text-sm font-semibold inline-flex items-center justify-center"
            >
              Return Home
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const inputClass =
    'w-full min-h-[48px] rounded-md border border-[#E5DFD3] px-3.5 py-2.5 text-base text-[#1E242B] bg-white focus:outline-none focus:ring-2 focus:ring-[#B89347]/40 focus:border-[#B89347]'

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#0A192F]">
          Register / Update Alumni Profile
        </h1>
        <div className="w-12 h-0.5 bg-[#B89347] my-3" />
        <p className="text-base text-[#525C68]">
          Takes about 2 minutes. Submissions are reviewed by the Secretariat before appearing
          publicly.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-md p-6 sm:p-8 border border-[#E5DFD3] border-t-2 border-t-[#B89347] space-y-8"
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
          <h2 className="font-serif text-lg font-bold text-[#0A192F] border-b border-[#E5DFD3] pb-2">
            1. Personal &amp; Batch Details
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-[#1E242B] mb-1.5">
                Full Name *
              </label>
              <input
                required
                type="text"
                value={form.full_name}
                onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                placeholder="e.g. Capt. Bilal Ahmed"
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#1E242B] mb-1.5">
                Batch / Passing-Out Year *
              </label>
              <input
                required
                type="text"
                value={form.batch_year}
                onChange={(e) => setForm({ ...form, batch_year: e.target.value })}
                placeholder="e.g. 2012"
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#1E242B] mb-1.5">
                Wing / Class / Section *
              </label>
              <input
                required
                type="text"
                value={form.class_section}
                onChange={(e) => setForm({ ...form, class_section: e.target.value })}
                placeholder="e.g. Jinnah Wing - A"
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#1E242B] mb-1.5">
                Cadet / Roll No (Optional)
              </label>
              <input
                type="text"
                value={form.roll_no}
                onChange={(e) => setForm({ ...form, roll_no: e.target.value })}
                placeholder="e.g. 2941"
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#1E242B] mb-1.5">
                Profile Photo (Optional)
              </label>
              <label className="min-h-[48px] flex items-center gap-2.5 px-3.5 py-2.5 rounded-md border border-[#E5DFD3] bg-[#FAF8F4] hover:bg-[#F5EFE0] cursor-pointer text-sm text-[#525C68]">
                <Upload className="w-4 h-4 text-[#B89347] shrink-0" />
                <span className="truncate">{photoFile ? photoFile.name : 'Choose photo...'}</span>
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
          <h2 className="font-serif text-lg font-bold text-[#0A192F] border-b border-[#E5DFD3] pb-2">
            2. Profession &amp; Contact
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-[#1E242B] mb-1.5">
                Profession / Industry *
              </label>
              <select
                value={form.profession}
                onChange={(e) => setForm({ ...form, profession: e.target.value })}
                className={inputClass}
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
                <label className="block text-sm font-semibold text-[#1E242B] mb-1.5">
                  Specify Profession *
                </label>
                <input
                  required
                  type="text"
                  value={form.custom_profession}
                  onChange={(e) => setForm({ ...form, custom_profession: e.target.value })}
                  className={inputClass}
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-semibold text-[#1E242B] mb-1.5">
                Organisation / Company
              </label>
              <input
                type="text"
                value={form.organisation}
                onChange={(e) => setForm({ ...form, organisation: e.target.value })}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#1E242B] mb-1.5">
                Designation / Role
              </label>
              <input
                type="text"
                value={form.designation}
                onChange={(e) => setForm({ ...form, designation: e.target.value })}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#1E242B] mb-1.5">City *</label>
              <input
                required
                type="text"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#1E242B] mb-1.5">
                Country *
              </label>
              <input
                required
                type="text"
                value={form.country}
                onChange={(e) => setForm({ ...form, country: e.target.value })}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#1E242B] mb-1.5">
                Phone / WhatsApp *
              </label>
              <input
                required
                type="text"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+92 300 1234567"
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

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-[#1E242B] mb-1.5">
                Short Bio / Achievement (Optional)
              </label>
              <textarea
                rows={3}
                value={form.bio}
                onChange={(e) => setForm({ ...form, bio: e.target.value })}
                className="w-full rounded-md border border-[#E5DFD3] px-3.5 py-2.5 text-base text-[#1E242B]"
              />
            </div>
          </div>
        </div>

        {/* Section 3 */}
        <div className="space-y-4">
          <h2 className="font-serif text-lg font-bold text-[#0A192F] border-b border-[#E5DFD3] pb-2">
            3. Mentoring &amp; Privacy Consent
          </h2>

          <label className="flex items-start gap-3 cursor-pointer text-base text-[#0A192F] font-medium py-1">
            <input
              type="checkbox"
              checked={form.willing_to_mentor}
              onChange={(e) => setForm({ ...form, willing_to_mentor: e.target.checked })}
              className="mt-1 w-5 h-5 rounded text-[#0A192F]"
            />
            <span>I am willing to mentor cadets or junior alumni</span>
          </label>

          {form.willing_to_mentor && (
            <div>
              <label className="block text-sm font-semibold text-[#1E242B] mb-1.5">
                Mentoring Field
              </label>
              <select
                value={form.mentor_field}
                onChange={(e) => setForm({ ...form, mentor_field: e.target.value })}
                className={inputClass}
              >
                {MENTOR_FIELDS.map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="bg-[#FAF8F4] border border-[#E5DFD3] rounded-md p-5 space-y-3.5 text-sm sm:text-base text-[#1E242B]">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={form.consent_show_profile}
                onChange={(e) => setForm({ ...form, consent_show_profile: e.target.checked })}
                className="mt-1 w-5 h-5 rounded text-[#0A192F]"
              />
              <span>
                <strong>Public Directory:</strong> Show my name, batch, profession, and city in the
                public Alumni Directory.
              </span>
            </label>
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={form.consent_show_phone}
                onChange={(e) => setForm({ ...form, consent_show_phone: e.target.checked })}
                className="mt-1 w-5 h-5 rounded text-[#0A192F]"
              />
              <span>
                <strong>Show Phone Number:</strong> Display my phone/WhatsApp publicly (if
                unchecked, others can only reach me through Admin).
              </span>
            </label>
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={form.consent_show_email}
                onChange={(e) => setForm({ ...form, consent_show_email: e.target.checked })}
                className="mt-1 w-5 h-5 rounded text-[#0A192F]"
              />
              <span>
                <strong>Show Email Address:</strong> Display my email publicly (if unchecked,
                others can only reach me through Admin).
              </span>
            </label>
          </div>
        </div>

        {error && <p className="text-sm text-red-700 font-medium">{error}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="w-full min-h-[48px] py-3 rounded-md bg-[#B89347] hover:bg-[#9E7C37] text-white font-semibold text-base transition disabled:opacity-60"
        >
          {submitting ? 'Submitting...' : 'Submit Alumni Registration'}
        </button>
      </form>
    </div>
  )
}
