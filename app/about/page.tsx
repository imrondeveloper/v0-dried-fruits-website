import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ContactForm } from "@/components/contact-form"

export const metadata: Metadata = {
  title: "О компании",
  description:
    "КИРОПОЛЬ ФУДС — компания, специализирующаяся на оптовой торговле консервированными овощами, фруктами и орехами. Работаем с 2013 года.",
}

export default function AboutPage() {
  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-muted">
        <div className="mx-auto max-w-6xl px-4 py-3">
          <nav className="text-sm text-muted-foreground">
            <Link href="/" className="transition-colors hover:text-primary">Главная</Link>
            <span className="mx-2">/</span>
            <span className="text-foreground">О компании</span>
          </nav>
        </div>
      </div>

      <section className="bg-background py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="mb-8 flex items-center gap-4">
            <Image
              src="/images/main.png"
              alt="Кирополь Фудс"
              width={80}
              height={80}
              className="h-16 w-auto"
            />
            <h1 className="text-3xl font-bold text-foreground">О компании</h1>
          </div>

          <div className="prose prose-green max-w-none space-y-4 text-foreground">
            <p className="text-base leading-relaxed">
              КИРОПОЛЬ ФУДС — компания, специализирующаяся на оптовой торговле
              консервированными овощами, фруктами и орехами. Работаем с 2013 года.
            </p>
            <p className="text-base leading-relaxed">
              Начав свой путь, как небольшая торговая фирма по импорту
              сухофруктов и цукатов, компания сумела превратиться в одного из
              лидеров по продаже орехов и сухофруктов в Северо-Западном регионе.
            </p>
            <p className="text-base leading-relaxed">
              Мы зарекомендовали себя как надёжный партнёр для торговых и
              производственных компаний Москвы и регионов России.
            </p>
            <p className="text-base leading-relaxed">
              Мы осуществляем контроль качества поставляемой продукции и
              сотрудничаем с проверенными производителями консервированных овощей,
              фруктов и орехов.
            </p>

            <h2 className="mt-8 text-xl font-bold text-foreground">
              Наш ассортимент
            </h2>
            <ul className="list-disc space-y-1.5 pl-6 text-base text-foreground">
              <li>{'сухофрукты (изюм, курага, финики, инжир, чернослив и др.)'}</li>
              <li>{'орехи (кешью, миндаль, грецкий орех, арахис, бразильский орех и др.)'}</li>
              <li>{'семечки (подсолнечник, тыквенные семечки и др.)'}</li>
              <li>приправы, специи, пряности</li>
              <li>крупы</li>
              <li>{'сладости (арахис в сахаре, миндаль в кунжуте и сахаре и др.)'}</li>
              <li>{'цукаты (ананас, папайя, кокос и др.)'}</li>
            </ul>

            <h2 className="mt-8 text-xl font-bold text-foreground">
              Дополнительные услуги
            </h2>
            <ul className="list-disc space-y-1.5 pl-6 text-base text-foreground">
              <li>консультирование клиента квалифицированными сотрудниками компании</li>
              <li>производственная поддержка: обжарка или дробление орехов</li>
              <li>логистическая поддержка: доставка товара по Москве и регионам</li>
            </ul>

            <h2 className="mt-8 text-xl font-bold text-foreground">
              Наши преимущества
            </h2>
            <ul className="list-disc space-y-1.5 pl-6 text-base text-foreground">
              <li>оптимальное соотношение цены и качества товара</li>
              <li>вся продукция сертифицирована и соответствует международным стандартам</li>
              <li>широкий ассортимент</li>
              <li>гибкая система скидок для постоянных клиентов</li>
              <li>бесперебойные поставки</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Contact form */}
      <section className="bg-muted py-12">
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
