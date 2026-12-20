import { Link } from 'react-router-dom'
import { ShieldCheck, Lock, EyeOff, Trash2 } from 'lucide-react'

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div>
        <h1 className="font-serif text-3xl font-bold text-navy-900">
          Privacy, Consent &amp; Data Protection
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          How the WCCT Alumni Association protects member contact details and honours consent.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-2">
          <ShieldCheck className="w-6 h-6 text-gold-600" />
          <h2 className="font-semibold text-base text-navy-900">What Is Publicly Visible</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Only approved profiles where the alumnus explicitly checked{' '}
            <em>&ldquo;Show my profile publicly&rdquo;</em> appear in the Directory. Visible fields
            are limited to Name, Batch, Profession, Organisation, Designation, City/Country, Bio,
            and Mentoring availability.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-2">
          <EyeOff className="w-6 h-6 text-gold-600" />
          <h2 className="font-semibold text-base text-navy-900">
            Phone &amp; Email Hidden by Default
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Phone numbers and email addresses are <strong>never displayed</strong> unless you
            explicitly opt in via <code>consent_show_phone</code> or{' '}
            <code>consent_show_email</code>. Otherwise, visitors only see a{' '}
            <strong>&ldquo;Contact via Admin&rdquo;</strong> button.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-2">
          <Lock className="w-6 h-6 text-gold-600" />
          <h2 className="font-semibold text-base text-navy-900">Database &amp; Role Security</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            All records are protected by PostgreSQL Row-Level Security (RLS). Only authorized{' '}
            <code>super_admin</code> and <code>data_manager</code> accounts can view pending
            registrations or unconsented contact numbers.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-2">
          <Trash2 className="w-6 h-6 text-gold-600" />
          <h2 className="font-semibold text-base text-navy-900">
            Updating or Removing Your Profile
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            You can request immediate hiding, consent updates, or permanent deletion of your
            profile at any time via the{' '}
            <Link to="/contact" className="text-navy-800 font-semibold underline">
              Contact Secretariat
            </Link>{' '}
            page.
          </p>
        </div>
      </div>
    </div>
  )
}
