import { useEffect, useState } from 'react'
import { Link as ScrollLink } from 'react-scroll'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, CalendarCheck } from 'lucide-react'
import { SITE, NAV_LINKS } from '../data/siteData'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const navTextColor = scrolled || menuOpen ? 'text-ink' : 'text-white'

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled ? 'glass shadow-luxe py-3' : 'bg-transparent py-5'
      }`}
    >
      <nav className="max-w-screen-xl mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <ScrollLink
          to="home"
          spy={true}
          smooth={true}
          duration={600}
          offset={-80}
          className="cursor-pointer select-none"
          aria-label="Bloom Unisex Parlour home"
        >
          <span className={`font-display text-2xl md:text-3xl font-bold tracking-wide ${navTextColor}`}>
            Bloom <span className="text-gold">Unisex</span>
          </span>
        </ScrollLink>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <li key={link.to}>
              <ScrollLink
                to={link.to}
                spy={true}
                smooth={true}
                duration={600}
                offset={-80}
                onSetActive={() => setActiveSection(link.to)}
                className={`relative cursor-pointer font-medium text-sm tracking-wide transition-colors duration-300 pb-1 ${navTextColor} hover:text-gold`}
              >
                {link.name}
                <span
                  className={`absolute left-0 -bottom-0.5 h-[2px] bg-gold transition-all duration-300 ${
                    activeSection === link.to ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </ScrollLink>
            </li>
          ))}
        </ul>

        {/* Book Appointment CTA */}
        <div className="hidden lg:block">
          <ScrollLink
            to="booking"
            smooth={true}
            duration={600}
            offset={-80}
            className="btn-ripple inline-flex items-center gap-2 bg-gold-gradient text-ink font-semibold text-sm px-6 py-3 rounded-full shadow-gold hover:scale-105 hover:shadow-xl transition-all duration-300 cursor-pointer"
          >
            <CalendarCheck size={16} />
            Book Appointment
          </ScrollLink>
        </div>

        {/* Mobile Hamburger */}
        <button
          className={`lg:hidden ${navTextColor} focus:outline-none focus:ring-2 focus:ring-gold rounded-md p-1`}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="lg:hidden glass overflow-hidden"
          >
            <ul className="flex flex-col items-center gap-6 py-8">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <ScrollLink
                    to={link.to}
                    spy={true}
                    smooth={true}
                    duration={600}
                    offset={-60}
                    onClick={() => setMenuOpen(false)}
                    onSetActive={() => setActiveSection(link.to)}
                    className={`cursor-pointer font-medium text-base tracking-wide ${
                      activeSection === link.to ? 'text-gold' : 'text-ink'
                    }`}
                  >
                    {link.name}
                  </ScrollLink>
                </li>
              ))}
              <li>
                <ScrollLink
                  to="booking"
                  smooth={true}
                  duration={600}
                  offset={-60}
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center gap-2 bg-gold-gradient text-ink font-semibold text-sm px-6 py-3 rounded-full shadow-gold cursor-pointer"
                >
                  <CalendarCheck size={16} />
                  Book Appointment
                </ScrollLink>
              </li>
              <li className="text-muted text-sm">{SITE.phone}</li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
