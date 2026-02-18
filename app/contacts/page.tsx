import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { Phone, Mail, MapPin, Clock } from "lucide-react"
import { ContactForm } from "@/components/contact-form"

export const metadata: Metadata = {
  title: "Контакты",
  description:
    "Адрес, телефоны и реквизиты компании КИРОПОЛЬ ФУДС. Оптовая торговля консервированными овощами, фруктами и орехами.",
}

export default function ContactsPage() {
  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-muted">
        <div className="mx-auto max-w-6xl px-4 py-3">
          <nav className="text-sm text-muted-foreground">
            <Link href="/" className="transition-colors hover:text-primary">Главная</Link>
            <span className="mx-2">/</span>
            <span className="text-foreground">Контакты</span>
          </nav>
        </div>
      </div>

      <section className="bg-background py-12">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-8 flex items-center gap-4">
            <Image
              src="/images/main.png"
              alt="Кирополь Фудс"
              width={64}
              height={64}
              className="h-14 w-auto"
            />
            <h1 className="text-3xl font-bold text-foreground">Контакты</h1>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {/* Contact info */}
            <div className="space-y-6">
              <div>
                <h2 className="mb-1 text-xl font-bold text-foreground">Кирополь Фудс</h2>
                <p className="text-muted-foreground">
                  Торговля оптовая консервированными овощами, фруктами и орехами
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">Телефоны</p>
                    <a href="tel:+79637625895" className="text-sm text-muted-foreground hover:text-primary">
                      +7 963 762-58-95
                    </a>
                    <br />
                    <a href="tel:+992988028110" className="text-sm text-muted-foreground hover:text-primary">
                      +992 988028110
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">E-mail</p>
                    <a href="mailto:shafi.founder@gmail.com" className="text-sm text-muted-foreground hover:text-primary">
                      shafi.founder@gmail.com
                    </a>
                    <br />
                    <a href="mailto:kiropole.foods@gmail.com" className="text-sm text-muted-foreground hover:text-primary">
                      kiropole.foods@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <Clock className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">Часы работы</p>
                    <p className="text-sm text-muted-foreground">Ежедневно с 08:00 до 22:00</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">Юридический адрес</p>
                    <p className="text-sm text-muted-foreground">
                      119361, г. Москва, ул. Большая Очаковская, д. 1, кв. 40
                    </p>
                  </div>
                </div>
              </div>

              {/* Requisites */}
              <div className="rounded-lg border border-border bg-muted/50 p-5">
                <h3 className="mb-3 text-base font-semibold text-foreground">Реквизиты</h3>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <p>{'ОГРН 1137746819242 (от 09.09.2013)'}</p>
                  <p>{'ИНН 7724889394 / КПП 772901001'}</p>
                  <p>{'Уставный капитал: 3 000 000 руб.'}</p>
                  <p>Руководитель: Генеральный директор Негматов Насридин Джалолович</p>
                </div>
              </div>
            </div>

            {/* Contact form */}
            <div>
              <h2 className="mb-2 text-xl font-bold text-foreground">Оставить заявку</h2>
              <p className="mb-6 text-sm text-muted-foreground">
                Заполните поля формы, и наш специалист свяжется с вами
              </p>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
