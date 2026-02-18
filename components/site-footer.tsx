import Link from "next/link"
import Image from "next/image"
import { Phone, Mail, MapPin, Clock } from "lucide-react"

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Company info */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/images/main.png"
                alt="Кирополь Фудс"
                width={56}
                height={56}
                className="h-12 w-auto rounded-md bg-card/10 p-1"
              />
              <span className="text-lg font-bold text-primary-foreground">
                Кирополь Фудс
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-primary-foreground/80">
              Оптовая торговля консервированными овощами, фруктами и орехами.
              Надёжный партнёр с 2013 года.
            </p>
          </div>

          {/* Contact info */}
          <div className="flex flex-col gap-3">
            <h3 className="text-base font-semibold text-primary-foreground">Контакты</h3>
            <div className="flex flex-col gap-2.5">
              <a href="tel:+79637625895" className="flex items-center gap-2 text-sm text-primary-foreground/80 transition-colors hover:text-primary-foreground">
                <Phone className="h-4 w-4 shrink-0" />
                +7 963 762-58-95
              </a>
              <a href="tel:+992988028110" className="flex items-center gap-2 text-sm text-primary-foreground/80 transition-colors hover:text-primary-foreground">
                <Phone className="h-4 w-4 shrink-0" />
                +992 988028110
              </a>
              <a href="mailto:kiropole.foods@gmail.com" className="flex items-center gap-2 text-sm text-primary-foreground/80 transition-colors hover:text-primary-foreground">
                <Mail className="h-4 w-4 shrink-0" />
                kiropole.foods@gmail.com
              </a>
              <div className="flex items-center gap-2 text-sm text-primary-foreground/80">
                <Clock className="h-4 w-4 shrink-0" />
                Ежедневно с 08:00 до 22:00
              </div>
            </div>
          </div>

          {/* Address + links */}
          <div className="flex flex-col gap-3">
            <h3 className="text-base font-semibold text-primary-foreground">Адрес</h3>
            <div className="flex items-start gap-2 text-sm text-primary-foreground/80">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
              119361, г. Москва, ул. Большая Очаковская, д. 1, кв. 40
            </div>
            <nav className="mt-2 flex flex-col gap-1.5">
              <Link href="/products" className="text-sm text-primary-foreground/80 transition-colors hover:text-primary-foreground">
                Продукция
              </Link>
              <Link href="/about" className="text-sm text-primary-foreground/80 transition-colors hover:text-primary-foreground">
                О компании
              </Link>
              <Link href="/contacts" className="text-sm text-primary-foreground/80 transition-colors hover:text-primary-foreground">
                Контакты
              </Link>
            </nav>
          </div>
        </div>

        <div className="mt-8 border-t border-primary-foreground/20 pt-6 text-center text-sm text-primary-foreground/60">
          {'Copyright \u00A9 2013 \u2013 2026 \u00B7 \u041A\u0418\u0420\u041E\u041F\u041E\u041B\u042C \u0424\u0423\u0414\u0421 \u00B7 \u041C\u043E\u0441\u043A\u0432\u0430'}
        </div>
      </div>
    </footer>
  )
}
