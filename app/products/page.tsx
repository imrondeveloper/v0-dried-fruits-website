import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { createClient } from "@/lib/supabase/server"
import { ContactForm } from "@/components/contact-form"

export const metadata: Metadata = {
  title: "Продукция",
  description: "Каталог продукции Кирополь Фудс — сухофрукты, орехи, семечки, цукаты и др. оптом.",
}

interface Product {
  id: string
  title: string
  description: string | null
  image_url: string | null
  price: string | null
  category: string
  packaging: string | null
  country: string | null
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>
}) {
  const params = await searchParams
  const supabase = await createClient()

  let query = supabase
    .from("products")
    .select("*")
    .eq("published", true)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false })

  if (params.category) {
    query = query.eq("category", params.category)
  }

  const { data: products } = await query

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-muted">
        <div className="mx-auto max-w-6xl px-4 py-3">
          <nav className="text-sm text-muted-foreground">
            <Link href="/" className="transition-colors hover:text-primary">Главная</Link>
            <span className="mx-2">/</span>
            <span className="text-foreground">
              {params.category ? params.category : "Продукция"}
            </span>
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
            <h1 className="text-3xl font-bold text-foreground">
              {params.category ? params.category : "Вся продукция"}
            </h1>
          </div>

          {/* Category filters */}
          <div className="mb-8 flex flex-wrap gap-2">
            <Link
              href="/products"
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                !params.category
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              Все
            </Link>
            {["Сухофрукты", "Орехи", "Семечки", "Сладости", "Цукаты", "Экзотика"].map((cat) => (
              <Link
                key={cat}
                href={`/products?category=${encodeURIComponent(cat)}`}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  params.category === cat
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {cat}
              </Link>
            ))}
          </div>

          {/* Products grid */}
          {products && products.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {(products as Product[]).map((product) => (
                <div
                  key={product.id}
                  className="flex flex-col gap-3 rounded-xl border border-border bg-card p-5 transition-all hover:shadow-md"
                >
                  {product.image_url && (
                    <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-muted">
                      <Image
                        src={product.image_url}
                        alt={product.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}
                  <h3 className="text-base font-semibold text-card-foreground">
                    {product.title}
                  </h3>
                  {product.description && (
                    <p className="text-sm text-muted-foreground">{product.description}</p>
                  )}
                  <div className="flex flex-col gap-1 text-sm text-muted-foreground">
                    {product.packaging && (
                      <div className="flex justify-between">
                        <span>Упаковка</span>
                        <span className="font-medium text-foreground">{product.packaging}</span>
                      </div>
                    )}
                    {product.country && (
                      <div className="flex justify-between">
                        <span>Страна</span>
                        <span className="font-medium text-foreground">{product.country}</span>
                      </div>
                    )}
                  </div>
                  {product.price && (
                    <div className="mt-auto pt-2 text-lg font-bold text-primary">
                      {product.price}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-border bg-card p-12 text-center">
              <p className="text-lg font-medium text-muted-foreground">
                Товары скоро появятся
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Свяжитесь с нами для получения актуального прайс-листа
              </p>
              <Link
                href="/contacts"
                className="mt-4 inline-block rounded-lg bg-primary px-6 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
              >
                Связаться с нами
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Contact form */}
      <section className="bg-muted py-12">
        <div className="mx-auto max-w-xl px-4">
          <h2 className="mb-2 text-center text-2xl font-bold text-foreground">
            Заказать продукцию
          </h2>
          <p className="mb-6 text-center text-sm text-muted-foreground">
            Оставьте заявку и мы свяжемся с вами для обсуждения заказа
          </p>
          <ContactForm />
        </div>
      </section>
    </>
  )
}
