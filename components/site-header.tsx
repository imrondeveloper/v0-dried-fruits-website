"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Phone, Menu, X } from "lucide-react"
import { useState } from "react"

const navItems = [
  { href: "/", label: "Главная" },
  { href: "/products", label: "Продукция" },
  { href: "/kuraga", label: "Курага" },
  { href: "/news", label: "Новости" },
  { href: "/about", label: "О компании" },
  { href: "/contacts", label: "Контакты" },
]

export function SiteHeader() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="border-b border-border bg-card">
      {/* Top bar */}
      <div className="bg-primary">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2">
          <p className="text-sm text-primary-foreground">
            Торговля оптовая консервированными овощами, фруктами и орехами
          </p>
          <div className="hidden items-center gap-4 md:flex">
            <a
              href="tel:+79637625895"
              className="flex items-center gap-1.5 text-sm text-primary-foreground transition-colors hover:text-primary-foreground/80"
            >
              <Phone className="h-3.5 w-3.5" />
              +7 963 762-58-95
            </a>
            <a
              href="tel:+992988028110"
              className="flex items-center gap-1.5 text-sm text-primary-foreground transition-colors hover:text-primary-foreground/80"
            >
              <Phone className="h-3.5 w-3.5" />
              +992 988028110
            </a>
          </div>
        </div>
      </div>

      {/* Logo + Nav */}
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex shrink-0 items-center gap-3">
          <Image
            src="/images/main.png"
            alt="Кирополь Фудс"
            width={64}
            height={64}
            className="h-14 w-auto md:h-16"
            priority
          />
        </Link>

        {/* Desktop nav - centered */}
        <nav className="hidden flex-1 justify-center md:flex">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : "text-foreground hover:bg-muted"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Mobile menu button */}
        <button
          className="rounded-lg p-2 text-foreground transition-colors hover:bg-muted md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Закрыть меню" : "Открыть меню"}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <nav className="border-t border-border bg-card px-4 pb-4 md:hidden">
          <ul className="flex flex-col gap-1 pt-2">
            {navItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : "text-foreground hover:bg-muted"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
          <div className="mt-3 flex flex-col gap-2 border-t border-border pt-3">
            <a href="tel:+79637625895" className="flex items-center gap-2 text-sm text-foreground">
              <Phone className="h-4 w-4 text-primary" />
              +7 963 762-58-95
            </a>
            <a href="tel:+992988028110" className="flex items-center gap-2 text-sm text-foreground">
              <Phone className="h-4 w-4 text-primary" />
              +992 988028110
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
