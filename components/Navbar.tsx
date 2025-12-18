import Image from 'next/image'

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-gradient-to-b from-slate-900/80 to-slate-900/60 backdrop-blur border-b border-white/10">
      <div className="relative max-w-7xl mx-auto px-8 py-5 text-white flex items-center">

        {/* LOGO */}
        <a href="#home" className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="Manono Noah"
            width={44}
            height={44}
            className="rounded-full object-cover ring-2 ring-white/10"
          />
        </a>

        {/* LIENS CENTRAUX */}
        <ul className="absolute left-1/2 -translate-x-1/2 flex gap-12 text-base font-medium tracking-wide">
          {[
            { href: '#home', label: 'Home' },
            {href: '#about me', label: 'About Me' },
            { href: '#experience', label: 'Experience' },
            { href: '#skills', label: 'Skills' },
            
          ].map(link => (
            <li key={link.href} className="relative group">
              <a
                href={link.href}
                className="text-slate-200 transition-colors duration-300 group-hover:text-white"
              >
                {link.label}
              </a>

              {/* underline animé */}
              <span className="
                absolute left-1/2 -translate-x-1/2 -bottom-2
                h-[2px] w-0 bg-sky-400
                transition-all duration-300
                group-hover:w-full
              " />
            </li>
          ))}
        </ul>

        {/* CONTACT À DROITE */}
        <div className="ml-auto">
          <a
            href="#contact"
            className="
              text-base font-medium tracking-wide
              text-slate-200 hover:text-white
              relative group
            "
          >
            Contact
            <span className="
              absolute left-0 -bottom-2 h-[2px] w-0
              bg-sky-400 transition-all duration-300
              group-hover:w-full
            " />
          </a>
        </div>

      </div>
    </nav>
  )
}