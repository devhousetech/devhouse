import { useState, useEffect } from "react"
import { createPortal } from "react-dom"

export interface NavLink {
  label: string
  href: string
}

export interface MobileNavProps {
  links: NavLink[]
}

export default function MobileNav({ links }: MobileNavProps) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav-panel"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
        className="relative z-[110] flex h-10 w-10 flex-col items-center justify-center gap-1.5"
      >
        <span
          className="block h-px w-6 bg-offwhite transition-transform duration-200"
          style={{
            transform: open ? "translateY(2px) rotate(45deg)" : "none",
          }}
        />
        <span
          className="block h-px w-6 bg-offwhite transition-transform duration-200"
          style={{
            transform: open ? "translateY(-2px) rotate(-45deg)" : "none",
          }}
        />
      </button>

      {mounted &&
        createPortal(
          <div
            id="mobile-nav-panel"
            className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-y-auto bg-[#0c0d0f] px-6 py-24 transition-all duration-300 ease-out ${
              open
                ? "opacity-100 translate-y-0 pointer-events-auto"
                : "opacity-0 -translate-y-4 pointer-events-none"
            }`}
          >
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="absolute top-6 right-6 text-3xl font-display text-offwhite"
            >
              ✕
            </button>
            <nav aria-label="Mobile">
              <ul className="flex flex-col items-center gap-6 text-center">
                {links.map((link, index) => (
                  <li
                    key={link.href}
                    className={`transition-all duration-300 ease-out ${
                      open
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-2"
                    }`}
                    style={{
                      transitionDelay: open ? `${index * 50}ms` : "0ms",
                    }}
                  >
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="font-display font-bold text-3xl uppercase text-offwhite"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-12">
              <a
                href="/contact"
                onClick={() => setOpen(false)}
                className="font-display font-bold inline-flex items-center justify-center rounded-sm border border-offwhite px-6 py-3 text-sm uppercase tracking-wide text-bg bg-offwhite"
              >
                Book a call
              </a>
            </div>
          </div>,
          document.body,
        )}
    </div>
  )
}
