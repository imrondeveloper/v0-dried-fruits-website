import Link from "next/link"
import Image from "next/image"
import { ShieldCheck, Award, Truck, Handshake, Package } from "lucide-react"
import { ContactForm } from "@/components/contact-form"

const categories = [
  { title: "Сухофрукты", href: "/products?category=Сухофрукты", description: "Изюм, финики, инжир, чернослив и др." },
  { title: "Курага", href: "/kuraga", description: "Собственное производство в Таджикистане" },
  { title: "Орехи", href: "/products?category=Орехи", description: "Кешью, миндаль, грецкий орех, арахис и др." },
  { title: "Семечки", href: "/products?category=Семечки", description: "Подсолнечник, тыквенные семечки и др." },
  { title: "Сладости", href: "/products?category=Сладости", description: "Арахис в сахаре, миндаль в кунжуте и др." },
  { title: "Цукаты", href: "/products?category=Цукаты", description: "Ананас, папайя, кокос и др." },
]

const advantages = [
  {
    icon: ShieldCheck,
    title: "Оптимальное соотношение цены и качества",
    description: "Прямые поставки от проверенных производителей",
  },
  {
    icon: Award,
    title: "Вся продукция сертифицирована",
    description: "Соответствие международным стандартам качества",
  },
  {
    icon: Package,
    title: "Широкий ассортимент",
    description: "Более 100 наименований продукции",
  },
  {
    icon: Handshake,
    title: "Гибкая система скидок",
    description: "Выгодные условия для постоянных клиентов",
  },
  {
    icon: Truck,
    title: "Бесперебойные поставки",
    description: "Доставка по Москве и регионам России",
  },
]

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-primary">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-16 text-center md:py-24">
          <Image
            src="/images/main.png"
            alt="Кирополь Фудс"
            width={180}
            height={180}
            className="h-32 w-auto md:h-44"
            priority
          />
          <h1 className="text-balance text-3xl font-bold text-primary-foreground md:text-5xl">
            Кирополь Фудс
          </h1>
          <p className="max-w-2xl text-balance text-lg leading-relaxed text-primary-foreground/85 md:text-xl">
            Оптовая торговля консервированными овощами, фруктами и орехами.
            Надёжный партнёр с 2013 года.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/products"
              className="rounded-lg bg-secondary px-6 py-3 text-sm font-semibold text-secondary-foreground transition-colors hover:bg-secondary/90"
            >
              Наша продукция
            </Link>
            <Link
              href="/contacts"
              className="rounded-lg border border-primary-foreground/30 px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
            >
              Связаться с нами
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="bg-background py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="mb-8 text-center text-2xl font-bold text-foreground md:text-3xl">
            Каталог продукции
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat) => (
              <Link
                key={cat.title}
                href={cat.href}
                className="group flex flex-col gap-2 rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/40 hover:shadow-md"
              >
                <h3 className="text-lg font-semibold text-card-foreground group-hover:text-primary">
                  {cat.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {cat.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section className="bg-muted py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="mb-8 text-center text-2xl font-bold text-foreground md:text-3xl">
            Почему мы?
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {advantages.map((adv) => (
              <div
                key={adv.title}
                className="flex flex-col items-center gap-3 rounded-xl bg-card p-6 text-center shadow-sm"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <adv.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-base font-semibold text-card-foreground">
                  {adv.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {adv.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact form */}
      <section className="bg-background py-16">
        <div className="mx-auto max-w-xl px-4">
          <h2 className="mb-2 text-center text-2xl font-bold text-foreground">
            Оставить заявку
          </h2>
          <p className="mb-6 text-center text-sm text-muted-foreground">
            Заполните поля формы, и наш специалист свяжется с вами
          </p>
          <ContactForm />
        </div>
      </section>
    </>
  )
}
