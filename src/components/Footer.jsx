import { Link as ScrollLink } from 'react-scroll'
import { Instagram, Facebook, MessageCircle, MapPin, Heart } from 'lucide-react'
import { SITE, NAV_LINKS, SERVICE_CATEGORIES } from '../data/siteData'

const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-ink text-gray-400 pt-20 pb-8">
      <div className="max-w-screen-xl mx-auto px-4">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Logo + About */}
          <div>
            <span className="font-display text-2xl font-bold text-white tracking-wide">
              Bloom <span className="text-gold">Unisex</span>
            </span>
            <p className="text-sm leading-relaxed mt-4 font-light max-w-xs">
              Premium hair, beauty and skin care treatments delivered with artistry, hygiene and heart.
            </p>
            <div className="flex items-center gap-3 mt-6">
              <a
                href={SITE.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold-gradient hover:text-ink transition-all duration-300"
              >
                <Instagram size={16} />
              </a>
              <a
                href={SITE.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold-gradient hover:text-ink transition-all duration-300"
              >
                <Facebook size={16} />
              </a>
              <a
                href={SITE.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold-gradient hover:text-ink transition-all duration-300"
              >
                <MessageCircle size={16} />
              </a>
              <a
                href={SITE.social.maps}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Google Maps"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold-gradient hover:text-ink transition-all duration-300"
              >
                <MapPin size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-white text-lg font-semibold mb-5 tracking-wide">
              Quick Links
            </h4>
            <ul className="space-y-3 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <ScrollLink
                    to={link.to}
                    smooth={true}
                    duration={600}
                    offset={-80}
                    className="cursor-pointer hover:text-gold transition-colors duration-300"
                  >
                    {link.name}
                  </ScrollLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-white text-lg font-semibold mb-5 tracking-wide">
              Services
            </h4>
            <ul className="space-y-3 text-sm">
              {SERVICE_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <ScrollLink
                    to="services"
                    smooth={true}
                    duration={600}
                    offset={-80}
                    className="cursor-pointer hover:text-gold transition-colors duration-300"
                  >
                    {cat.title}
                  </ScrollLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display text-white text-lg font-semibold mb-5 tracking-wide">
              Contact
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a href={SITE.phoneHref} className="hover:text-gold transition-colors duration-300">
                  {SITE.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} className="hover:text-gold transition-colors duration-300">
                  {SITE.email}
                </a>
              </li>
              <li className="leading-relaxed">{SITE.address}</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-xs text-gray-500">
          <p>&copy; {year} Bloom Unisex Parlour. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Designed with <Heart size={12} className="text-gold" fill="#D4AF37" /> for beauty &amp; elegance
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
