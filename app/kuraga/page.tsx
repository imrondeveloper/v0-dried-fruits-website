import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { ContactForm } from "@/components/contact-form"

export const metadata: Metadata = {
  title: "Курага оптом",
  description:
    "Курага от 160 руб/кг производства Турции и Таджикистана. Большой ассортимент сортов, выгодные цены, кратчайшие сроки доставки.",
}

const kuragaProducts = [
  { name: 'Курага Индустр. "Столовая"', packaging: "Коробка 10 кг", country: "Таджикистан", price: "160" },
  { name: "Курага №7-8", packaging: "Коробка 10 кг", country: "Таджикистан", price: "180" },
  { name: "Курага №6", packaging: "Коробка 10 кг", country: "Таджикистан", price: "200" },
  { name: "Курага №3", packaging: "Коробка 10 кг", country: "Таджикистан", price: "260" },
  { name: "Курага №2", packaging: "Коробка 10 кг", country: "Таджикистан", price: "300" },
  { name: "Курага Джамбо", packaging: "Коробка 5 кг", country: "Таджикистан", price: "475" },
  { name: 'Курага Джамбо "Элитная"', packaging: "Коробка 5 кг", country: "Таджикистан", price: "795" },
  { name: 'Курага "Шоколадная"', packaging: "Коробка 10 кг", country: "Таджикистан", price: "800" },
  { name: "Урюк", packaging: "Коробка 5 кг", country: "Таджикистан", price: "250" },
  { name: 'Урюк "Шоколадный"', packaging: "Коробка 5 кг", country: "Таджикистан", price: "300" },
  { name: "Курага Индустриальная", packaging: "Коробка 12,5 кг", country: "Турция", price: "350" },
  { name: "Курага №8 (Турция)", packaging: "Коробка 4,75 кг", country: "Турция", price: "450" },
  { name: "Курага №3 (Турция)", packaging: "Коробка 4,75 кг", country: "Турция", price: "650" },
  { name: "Курага №1 (Турция)", packaging: "Коробка 4,75 кг", country: "Турция", price: "800" },
]

export default function KuragaPage() {
  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-muted">
        <div className="mx-auto max-w-6xl px-4 py-3">
          <nav className="text-sm text-muted-foreground">
            <Link href="/" className="transition-colors hover:text-primary">Главная</Link>
            <span className="mx-2">/</span>
            <span className="text-foreground">Курага</span>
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
            <div>
              <h1 className="text-3xl font-bold text-foreground">Курага оптом</h1>
              <p className="mt-1 text-muted-foreground">
                Цены на курагу и урюк от Кирополь Фудс
              </p>
            </div>
          </div>

          <p className="mb-8 max-w-3xl text-base leading-relaxed text-foreground">
            {"Компания \u00ABКирополь Фудс\u00BB уже больше 10 лет занимается импортом сухофруктов и цукатов. У компании есть собственное производство кураги в Таджикистане. Также поставки осуществляются из Турции."}
          </p>

          {/* Product grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {kuragaProducts.map((product) => (
              <div
                key={product.name}
                className="flex flex-col gap-3 rounded-xl border border-border bg-card p-5 transition-all hover:shadow-md"
              >
                <h3 className="text-base font-semibold text-card-foreground">
                  {product.name}
                </h3>
                <div className="flex flex-col gap-1 text-sm text-muted-foreground">
                  <div className="flex justify-between">
                    <span>Упаковка</span>
                    <span className="font-medium text-foreground">{product.packaging}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Страна</span>
                    <span className="font-medium text-foreground">{product.country}</span>
                  </div>
                </div>
                <div className="mt-auto pt-2 text-lg font-bold text-primary">
                  {"От " + product.price + " руб/кг"}
                </div>
              </div>
            ))}
          </div>

          {/* Info section */}
          <div className="mt-12 max-w-3xl space-y-4 text-base leading-relaxed text-foreground">
            <h2 className="text-xl font-bold">Полезные свойства кураги</h2>
            <p>
              В период весеннего авитаминоза на курагу повышенный спрос, ведь в
              ней много витаминов (A, B1, B2, C), поэтому курага отлично подойдёт
              для заказа оптом не только предприятиям пищевой промышленности, но и
              компаниям оптовой и розничной торговли.
            </p>
            <p>
              Курага богата железом, калием, магнием, кальцием и фосфором. Она
              нормализует работу сердечно-сосудистой системы, укрепляет иммунитет
              и улучшает пищеварение.
            </p>
          </div>
        </div>
      </section>

      {/* Contact form */}
      <section className="bg-muted py-12">
        <div className="mx-auto max-w-xl px-4">
          <h2 className="mb-2 text-center text-2xl font-bold text-foreground">
            Заказать курагу
          </h2>
          <p className="mb-6 text-center text-sm text-muted-foreground">
            Оставьте заявку и мы свяжемся с вами для обсуждения деталей заказа
          </p>
          <ContactForm />
        </div>
      </section>
    </>
  )
}
