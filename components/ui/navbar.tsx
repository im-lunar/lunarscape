"use client"

import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import ThemeToggle from "./theme-toggle"

const navLinks = [
  { href: "/projects", label: "/projects" },
  { href: "/blogs",    label: "/blogs"    },
  { href: "/about",    label: "/me"       },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <aside className={`
          border-border
          flex flex-row items-center justify-between px-4 py-3 border-b
          md:flex-col md:justify-between md:items-start md:sticky md:top-0
          md:h-screen md:w-64 md:shrink-0 md:px-6 md:py-10 md:border-r md:border-b-0
      `}>

        {/* Logo + name */}
        <div className="flex items-center gap-3 md:flex-col md:items-start md:gap-2">
          <Image
            src="/avatar.jpg"
            alt="Lunar"
            priority
            width={64}
            height={64}
            className="rounded-full w-8 h-8 md:w-16 md:h-16 object-cover"
          />
          <Link href="/" className="font-mono text-lg font-semibold text-foreground transition-colors">
            <span style={{ color: "var(--cat-green)" }}>~/Bhushan.</span>
          </Link>

          {/* Desktop nav — hidden on mobile */}
          <nav className="hidden md:flex flex-col gap-3 mt-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-mono text-base text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Mobile right side: ThemeToggle + Hamburger */}
        <div className="flex items-center gap-3 md:hidden">
          <ThemeToggle />
          <button
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Desktop bottom bar */}
        <div className="border-t-2 py-2 hidden md:flex flex-col gap-3">
          <ThemeToggle />
          <div className="flex flex-row gap-4">
            <a href="https://github.com/im-lunar" target="_blank" rel="noopener noreferrer"
              className="font-mono text-sm text-muted-foreground hover:text-foreground transition-colors underline">
              github↗
            </a>
            <a href="https://x.com/iambhushansingh" target="_blank" rel="noopener noreferrer"
              className="font-mono text-sm text-muted-foreground hover:text-foreground transition-colors underline">
              x↗
            </a>
            <a href="https://www.linkedin.com/in/bhushansingh-tomar-346aa2324/" target="_blank" rel="noopener noreferrer"
              className="font-mono text-sm text-muted-foreground hover:text-foreground transition-colors underline">
              linkedin↗
            </a>
          </div>
          <span className="font-mono text-sm text-muted-foreground">© 2026 @im-lunar</span>
        </div>

      </aside>

      {/* Mobile dropdown menu */}
      {open && (
        <nav className="md:hidden flex flex-col border-b border-border bg-background px-4 py-3 gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="font-mono text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </>
  )
}