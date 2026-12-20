import { Link } from 'react-router-dom'
import { MessageCircle, Mail, MapPin } from 'lucide-react'
import { WHATSAPP_CHANNEL_URL } from '../data/seedData'

export default function Footer() {
  return (
    <footer className="bg-[#06101E] text-slate-300 border-t-2 border-[#B89347] mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Column 1: Identity & WhatsApp */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img
              src="/images/wcct-crest.jpg"
              alt="WCCT Crest"
              className="w-10 h-10 rounded-md object-cover border border-[#B89347]/50 bg-white"
            />
            <div>
              <span className="block font-serif font-bold text-lg text-white">
                WCCT Alumni Association
              </span>
              <span className="block text-xs text-[#CCA85C]">WAPDA Cadet College Tarbela</span>
            </div>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">
            Uniting Old Boys across generations and continents for brotherhood, cadet mentorship,
            and institutional service.
          </p>
          <a
            href={WHATSAPP_CHANNEL_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-5 min-h-[48px] px-5 py-2.5 rounded-md bg-emerald-700 hover:bg-emerald-600 text-white text-sm font-semibold inline-flex items-center gap-2 transition"
          >
            <MessageCircle className="w-4 h-4" />
            Join Official WhatsApp Channel
          </a>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h4 className="font-serif text-white font-semibold text-base mb-2">
            Alumni Portal
          </h4>
          <div className="w-12 h-0.5 bg-[#B89347] mb-4" />
          <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-slate-300">
            <li>
              <Link to="/directory" className="hover:text-[#CCA85C] transition">
                Alumni Directory
              </Link>
            </li>
            <li>
              <Link to="/register" className="hover:text-[#CCA85C] transition">
                Register Profile
              </Link>
            </li>
            <li>
              <Link to="/events" className="hover:text-[#CCA85C] transition">
                Events &amp; Reunions
              </Link>
            </li>
            <li>
              <Link to="/mentoring" className="hover:text-[#CCA85C] transition">
                Mentoring
              </Link>
            </li>
            <li>
              <Link to="/give-back" className="hover:text-[#CCA85C] transition">
                Give Back
              </Link>
            </li>
            <li>
              <Link to="/announcements" className="hover:text-[#CCA85C] transition">
                Announcements
              </Link>
            </li>
            <li>
              <Link to="/achievements" className="hover:text-[#CCA85C] transition">
                Success Stories
              </Link>
            </li>
            <li>
              <Link to="/gallery" className="hover:text-[#CCA85C] transition">
                Photo Gallery
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: College Contact & Governance */}
        <div>
          <h4 className="font-serif text-white font-semibold text-base mb-2">
            Secretariat &amp; Privacy
          </h4>
          <div className="w-12 h-0.5 bg-[#B89347] mb-4" />
          <div className="space-y-2.5 text-sm text-slate-300">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#B89347] shrink-0 mt-1" />
              <span>Old Boys Wing, WAPDA Cadet College Tarbela</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#B89347] shrink-0" />
              <span>secretariat@wcctalumni.org</span>
            </div>
          </div>
          <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap gap-4 text-sm">
            <Link to="/privacy" className="text-slate-300 hover:text-white underline">
              Privacy &amp; Consent Policy
            </Link>
            <Link to="/contact" className="text-slate-300 hover:text-white underline">
              Contact Us
            </Link>
            <Link to="/admin" className="text-[#CCA85C] hover:underline font-medium">
              Admin Portal
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 px-4 sm:px-6 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} WCCT Alumni Association. Honour, Discipline &amp; Brotherhood.
      </div>
    </footer>
  )
}
