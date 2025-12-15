import { Instagram, MapPin, Phone, Mail } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-black/80 border-t border-[#3A3A3A] py-12 md:py-16 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="text-2xl font-black text-[#CCF900] mb-4">DstNationC</h3>
            <p className="text-[#CCCCCC] text-sm">The Hub for Interesting People</p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-[#CCCCCC] text-sm">
              <li>
                <a href="#about" className="hover:text-[#CCF900] transition">
                  About
                </a>
              </li>
              <li>
                <a href="#experience" className="hover:text-[#CCF900] transition">
                  Experience
                </a>
              </li>
              <li>
                <a href="#spaces" className="hover:text-[#CCF900] transition">
                  Spaces
                </a>
              </li>
              <li>
                <a href="#collaborate" className="hover:text-[#CCF900] transition">
                  Collaborate
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-[#CCCCCC] text-sm">
                <Phone className="w-4 h-4" />
                <span>+20 101 611 6860</span>
              </div>
              <div className="flex items-center gap-2 text-[#CCCCCC] text-sm">
                <Mail className="w-4 h-4" />
                <span>info@dstnationc.com</span>
              </div>
              <a
                href="https://maps.app.goo.gl/bQudwX9sW8CwP3JFA"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[#CCCCCC] text-sm hover:text-[#CCF900] transition"
              >
                <MapPin className="w-4 h-4" />
                Mohandeseen, Cairo
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/dstnationc/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#CCF900] hover:text-white transition"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://www.facebook.com/people/DstnationC/61580495702370/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#CCF900] hover:text-white transition"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href="https://www.tiktok.com/@dstnationc?is_from_webapp=1&sender_device=pc"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#CCF900] hover:text-white transition"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-[#3A3A3A] pt-8 text-center text-[#CCCCCC] text-sm">
          <p>© DstNationC — The Hub for Interesting People</p>
          <p className="mt-2 text-xs text-[#999]">All Rights Reserved. Designed for Experience.</p>
        </div>
      </div>
    </footer>
  )
}
