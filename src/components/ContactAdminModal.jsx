import { useState } from 'react'
import { ShieldCheck, X, CheckCircle2 } from 'lucide-react'
import { submitContactMessage } from '../lib/dataService'

export default function ContactAdminModal({ alumnus, onClose }) {
  const [form, setForm] = useState({
    full_name: '',
    batch_year: '',
    email: '',
    phone: '',
    message: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')

  if (!alumnus) return null

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      await submitContactMessage({
        full_name: form.full_name,
        batch_year: form.batch_year,
        email: form.email,
        phone: form.phone,
        subject: `Contact Request for ${alumnus.full_name} (Batch ${alumnus.batch_year})`,
        message: form.message,
      })
      setDone(true)
    } catch (err) {
      setError(err.message || 'Could not send request.')
    } finally {
      setSubmitting(false)
    }
  }

  const inputClass =
    'w-full min-h-[48px] rounded-md border border-[#E5DFD3] px-3.5 py-2 text-base text-[#1E242B] bg-white'

  return (
    <div className="fixed inset-0 z-50 bg-[#06101E]/75 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-md max-w-md w-full shadow-2xl border border-[#E5DFD3] overflow-hidden">
        <div className="bg-[#0A192F] text-white px-5 py-4 flex items-center justify-between border-b-2 border-[#B89347]">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#CCA85C]" />
            <h3 className="font-serif font-bold text-base">Contact via Alumni Admin</h3>
          </div>
          <button
            onClick={onClose}
            className="text-slate-300 hover:text-white p-1"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {done ? (
            <div className="text-center py-6 space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-700 mx-auto" />
              <h4 className="font-serif font-bold text-xl text-[#0A192F]">Request Forwarded</h4>
              <p className="text-sm text-[#525C68]">
                The WCCT Alumni Secretariat has received your request to connect with{' '}
                <strong className="text-[#0A192F]">{alumnus.full_name}</strong> and will relay
                your message privately.
              </p>
              <button
                onClick={onClose}
                className="min-h-[48px] px-6 py-2.5 bg-[#0A192F] text-white rounded-md text-sm font-semibold"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-sm text-[#525C68] bg-[#FAF8F4] border border-[#E5DFD3] rounded-md p-3.5">
                <strong className="text-[#0A192F]">{alumnus.full_name}</strong> (Batch{' '}
                {alumnus.batch_year}) keeps direct contact details private. Submit your message
                below and our admin team will forward it.
              </p>

              <div>
                <label className="block text-sm font-semibold text-[#1E242B] mb-1">
                  Your Full Name *
                </label>
                <input
                  required
                  type="text"
                  value={form.full_name}
                  onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-semibold text-[#1E242B] mb-1">
                    Your Batch
                  </label>
                  <input
                    type="text"
                    value={form.batch_year}
                    onChange={(e) => setForm({ ...form, batch_year: e.target.value })}
                    placeholder="e.g. 2014"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#1E242B] mb-1">
                    Your Phone
                  </label>
                  <input
                    type="text"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#1E242B] mb-1">
                  Your Email *
                </label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#1E242B] mb-1">
                  Message / Purpose *
                </label>
                <textarea
                  required
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full rounded-md border border-[#E5DFD3] px-3.5 py-2.5 text-base"
                />
              </div>

              {error && <p className="text-sm text-red-700">{error}</p>}

              <div className="flex justify-end gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[48px] px-4 py-2 text-sm font-semibold text-[#525C68]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="min-h-[48px] px-5 py-2 bg-[#B89347] hover:bg-[#9E7C37] text-white rounded-md text-sm font-semibold disabled:opacity-60"
                >
                  {submitting ? 'Sending...' : 'Send via Admin'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
