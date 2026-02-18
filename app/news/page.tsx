import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { createClient } from "@/lib/supabase/server"
import { format } from "date-fns"
import { ru } from "date-fns/locale"

export const metadata: Metadata = {
  title: "Новости",
  description: "Последние новости компании Кирополь Фудс.",
}

interface NewsItem {
  id: string
  title: string
  content: string | null
  created_at: string
}

export default async function NewsPage() {
  const supabase = await createClient()
  const { data: news } = await supabase
    .from("news")
    .select("*")
    .eq("published", true)
    .order("created_at", { ascending: false })

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-muted">
        <div className="mx-auto max-w-6xl px-4 py-3">
          <nav className="text-sm text-muted-foreground">
            <Link href="/" className="transition-colors hover:text-primary">Главная</Link>
            <span className="mx-2">/</span>
            <span className="text-foreground">Новости</span>
          </nav>
        </div>
      </div>

      <section className="bg-background py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="mb-8 flex items-center gap-4">
            <Image
              src="/images/main.png"
              alt="Кирополь Фудс"
              width={64}
              height={64}
              className="h-14 w-auto"
            />
            <h1 className="text-3xl font-bold text-foreground">Новости</h1>
          </div>

          {news && news.length > 0 ? (
            <div className="flex flex-col gap-6">
              {(news as NewsItem[]).map((item) => (
                <article
                  key={item.id}
                  className="rounded-xl border border-border bg-card p-6"
                >
                  <time className="text-sm text-muted-foreground">
                    {format(new Date(item.created_at), "d MMMM yyyy", { locale: ru })}
                  </time>
                  <h2 className="mt-2 text-xl font-semibold text-card-foreground">
                    {item.title}
                  </h2>
                  {item.content && (
                    <p className="mt-3 leading-relaxed text-muted-foreground">
                      {item.content}
                    </p>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-border bg-card p-12 text-center">
              <p className="text-lg font-medium text-muted-foreground">
                Новости скоро появятся
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Следите за обновлениями нашей компании
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
