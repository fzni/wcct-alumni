import { Link } from 'react-router-dom'
import { Shield, MessageCircle } from 'lucide-react'
import { WHATSAPP_CHANNEL_URL } from '../data/seedData'

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300 border-t border-navy-800 mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2.5 mb-3">
            <img
              src="/images/wcct-crest.jpg"
              alt="WCCT Crest"
              className="w-8 h-8 rounded-md object-cover bg-white"
            />
            <span className="font-serif font-bold text-base text-white">
              WCCT Alumni Association
            </span>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed">
            Official network of WCCT Cadet College Old Boys—preserving brotherhood, mentorship, and
            service across batches.
          </p>
          <a
            href={WHATSAPP_CHANNEL_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-emerald-400 hover:text-emerald-300 transition"
          >
            <MessageCircle className="w-4 h-4" />
            Follow Official WhatsApp Channel →
          </a>
        </div>

        <div>
          <h4 className="text-white font-semibold text-xs uppercase tracking-wider mb-3">
            Network
          </h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li>
              <Link to="/directory" className="hover:text-white transition">
                Alumni Directory
              </Link>
            </li>
            <li>
              <Link to="/register" className="hover:text-white transition">
                Register / Update Profile
              </Link>
            </li>
            <li>
              <Link to="/mentoring" className="hover:text-white transition">
                Mentoring &amp; Career Help
              </Link>
            </li>
            <li>
              <Link to="/give-back" className="hover:text-white transition">
                Give Back &amp; Fee Support
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold text-xs uppercase tracking-wider mb-3">
            Campus &amp; News
          </h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li>
              <Link to="/events" className="hover:text-white transition">
                Events &amp; Reunions
              </Link>
            </li>
            <li>
              <Link to="/announcements" className="hover:text-white transition">
                Announcements
              </Link>
            </li>
            <li>
              <Link to="/achievements" className="hover:text-white transition">
                Success Stories
              </Link>
            </li>
            <li>
              <Link to="/gallery" className="hover:text-white transition">
                Photo Gallery
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold text-xs uppercase tracking-wider mb-3">
            Secretariat
          </h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li>
              <Link to="/about" className="hover:text-white transition">
                About &amp; Committee
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-white transition">
                Contact Us
              </Link>
            </li>
            <li>
              <Link to="/privacy" className="hover:text-white transition">
                Privacy &amp; Consent
              </Link>
            </li>
            <li>
              <Link to="/admin" className="text-gold-400 hover:text-gold-300 transition">
                Admin Portal
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-navy-900 py-4 px-4 sm:px-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} WCCT Alumni Association. All rights reserved.
      </div>
    </footer>
  )
}
