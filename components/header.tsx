"use client"

import Link from "next/link"
import Image from "next/image"

export default function Header() {
  const navItems = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Our Story", href: "#our-story" },
    { label: "Experience", href: "#experience" },
    { label: "Spaces", href: "#spaces" },
    { label: "Collaborate", href: "#collaborate" },
    { label: "Contact", href: "#contact" },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#1C1C1C]/95 backdrop-blur-sm border-b border-[#3A3A3A]">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="#home" className="flex items-center hover:opacity-80 transition-opacity">
            <Image src="/images/dstnationc-logo.png" alt="DstNationC" width={40} height={40} className="w-10 h-10" />
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-[#FFFDDD]/70 hover:text-[#CCF900] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Mobile menu button - placeholder */}
          <button className="md:hidden p-2 text-[#FFFDDD]" aria-label="Menu">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  )
}
