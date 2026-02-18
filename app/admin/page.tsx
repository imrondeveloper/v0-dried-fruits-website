"use client"

import { useEffect, useState, useCallback } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Pencil, Trash2, Plus, LogOut, Eye, EyeOff } from "lucide-react"

interface Product {
  id: string
  title: string
  description: string | null
  image_url: string | null
  price: string | null
  category: string
  packaging: string | null
  country: string | null
  published: boolean
  sort_order: number
}

interface NewsItem {
  id: string
  title: string
  content: string | null
  published: boolean
  created_at: string
}

export default function AdminPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [authenticated, setAuthenticated] = useState(false)
  const [products, setProducts] = useState<Product[]>([])
  const [news, setNews] = useState<NewsItem[]>([])
  const [contactRequests, setContactRequests] = useState<Array<{
    id: string; name: string; email: string | null; phone: string; message: string | null; created_at: string
  }>>([])

  // Product form
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [productForm, setProductForm] = useState({
    title: "", description: "", image_url: "", price: "", category: "Сухофрукты", packaging: "", country: "", published: true, sort_order: 0,
  })

  // News form
  const [editingNews, setEditingNews] = useState<NewsItem | null>(null)
  const [newsForm, setNewsForm] = useState({
    title: "", content: "", published: true,
  })

  const fetchProducts = useCallback(async () => {
    const res = await fetch("/api/admin/products")
    if (res.ok) setProducts(await res.json())
  }, [])

  const fetchNews = useCallback(async () => {
    const res = await fetch("/api/admin/news")
    if (res.ok) setNews(await res.json())
  }, [])

  const fetchContacts = useCallback(async () => {
    const supabase = createClient()
    const { data } = await supabase
      .from("contact_requests")
      .select("*")
      .order("created_at", { ascending: false })
    if (data) setContactRequests(data)
  }, [])

  useEffect(() => {
    async function checkAuth() {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push("/admin/login")
        return
      }
      setAuthenticated(true)
      setLoading(false)
    }
    checkAuth()
  }, [router])

  useEffect(() => {
    if (authenticated) {
      fetchProducts()
      fetchNews()
      fetchContacts()
    }
  }, [authenticated, fetchProducts, fetchNews, fetchContacts])

  async function handleLogout() {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push("/admin/login")
  }

  // Product CRUD
  async function handleProductSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (editingProduct) {
      await fetch("/api/admin/products", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: editingProduct.id, ...productForm }),
      })
    } else {
      await fetch("/api/admin/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(productForm),
      })
    }
    setEditingProduct(null)
    resetProductForm()
    fetchProducts()
  }

  async function deleteProduct(id: string) {
    if (!confirm("Удалить товар?")) return
    await fetch(`/api/admin/products?id=${id}`, { method: "DELETE" })
    fetchProducts()
  }

  function editProduct(product: Product) {
    setEditingProduct(product)
    setProductForm({
      title: product.title,
      description: product.description || "",
      image_url: product.image_url || "",
      price: product.price || "",
      category: product.category,
      packaging: product.packaging || "",
      country: product.country || "",
      published: product.published,
      sort_order: product.sort_order,
    })
  }

  function resetProductForm() {
    setProductForm({
      title: "", description: "", image_url: "", price: "", category: "Сухофрукты", packaging: "", country: "", published: true, sort_order: 0,
    })
    setEditingProduct(null)
  }

  // News CRUD
  async function handleNewsSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (editingNews) {
      await fetch("/api/admin/news", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: editingNews.id, ...newsForm }),
      })
    } else {
      await fetch("/api/admin/news", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newsForm),
      })
    }
    setEditingNews(null)
    resetNewsForm()
    fetchNews()
  }

  async function deleteNews(id: string) {
    if (!confirm("Удалить новость?")) return
    await fetch(`/api/admin/news?id=${id}`, { method: "DELETE" })
    fetchNews()
  }

  function editNews(item: NewsItem) {
    setEditingNews(item)
    setNewsForm({
      title: item.title,
      content: item.content || "",
      published: item.published,
    })
  }

  function resetNewsForm() {
    setNewsForm({ title: "", content: "", published: true })
    setEditingNews(null)
  }

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-muted-foreground">Загрузка...</p>
      </div>
    )
  }

  if (!authenticated) return null

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Image src="/images/main.png" alt="Кирополь Фудс" width={48} height={48} className="h-10 w-auto" />
          <h1 className="text-2xl font-bold text-foreground">Панель управления</h1>
        </div>
        <Button variant="outline" size="sm" onClick={handleLogout}>
          <LogOut className="mr-2 h-4 w-4" /> Выйти
        </Button>
      </div>

      <Tabs defaultValue="products">
        <TabsList className="mb-6">
          <TabsTrigger value="products">Товары ({products.length})</TabsTrigger>
          <TabsTrigger value="news">Новости ({news.length})</TabsTrigger>
          <TabsTrigger value="contacts">Заявки ({contactRequests.length})</TabsTrigger>
        </TabsList>

        {/* Products Tab */}
        <TabsContent value="products">
          <div className="mb-6 rounded-xl border border-border bg-card p-6">
            <h2 className="mb-4 text-lg font-semibold text-card-foreground">
              {editingProduct ? "Редактировать товар" : "Добавить товар"}
            </h2>
            <form onSubmit={handleProductSubmit} className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <Label>Название</Label>
                <Input value={productForm.title} onChange={(e) => setProductForm({ ...productForm, title: e.target.value })} required />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label>Категория</Label>
                <Input value={productForm.category} onChange={(e) => setProductForm({ ...productForm, category: e.target.value })} placeholder="Сухофрукты, Орехи..." />
              </div>
              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <Label>Описание</Label>
                <Textarea value={productForm.description} onChange={(e) => setProductForm({ ...productForm, description: e.target.value })} rows={2} />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label>URL изображения</Label>
                <Input value={productForm.image_url} onChange={(e) => setProductForm({ ...productForm, image_url: e.target.value })} placeholder="https://..." />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label>Цена</Label>
                <Input value={productForm.price} onChange={(e) => setProductForm({ ...productForm, price: e.target.value })} placeholder="От 160 руб/кг" />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label>Упаковка</Label>
                <Input value={productForm.packaging} onChange={(e) => setProductForm({ ...productForm, packaging: e.target.value })} placeholder="Коробка 10 кг" />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label>Страна</Label>
                <Input value={productForm.country} onChange={(e) => setProductForm({ ...productForm, country: e.target.value })} placeholder="Таджикистан" />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label>Порядок сортировки</Label>
                <Input type="number" value={productForm.sort_order} onChange={(e) => setProductForm({ ...productForm, sort_order: parseInt(e.target.value) || 0 })} />
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" id="p-published" checked={productForm.published} onChange={(e) => setProductForm({ ...productForm, published: e.target.checked })} />
                <Label htmlFor="p-published">Опубликовать</Label>
              </div>
              <div className="flex gap-2 sm:col-span-2">
                <Button type="submit" className="bg-primary text-primary-foreground hover:bg-primary/90">
                  <Plus className="mr-2 h-4 w-4" />
                  {editingProduct ? "Сохранить" : "Добавить"}
                </Button>
                {editingProduct && (
                  <Button type="button" variant="outline" onClick={resetProductForm}>
                    Отмена
                  </Button>
                )}
              </div>
            </form>
          </div>

          <div className="flex flex-col gap-3">
            {products.map((product) => (
              <div key={product.id} className="flex items-center justify-between rounded-lg border border-border bg-card p-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-card-foreground">{product.title}</span>
                    {product.published ? (
                      <span className="flex items-center gap-1 rounded bg-primary/10 px-2 py-0.5 text-xs text-primary"><Eye className="h-3 w-3" /> Опуб.</span>
                    ) : (
                      <span className="flex items-center gap-1 rounded bg-muted px-2 py-0.5 text-xs text-muted-foreground"><EyeOff className="h-3 w-3" /> Черновик</span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">{product.category} {product.price && `\u00B7 ${product.price}`}</p>
                </div>
                <div className="flex gap-1">
                  <Button variant="ghost" size="sm" onClick={() => editProduct(product)}>
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => deleteProduct(product.id)} className="text-destructive hover:text-destructive">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
            {products.length === 0 && (
              <p className="text-center text-muted-foreground py-8">Товаров пока нет. Добавьте первый товар выше.</p>
            )}
          </div>
        </TabsContent>

        {/* News Tab */}
        <TabsContent value="news">
          <div className="mb-6 rounded-xl border border-border bg-card p-6">
            <h2 className="mb-4 text-lg font-semibold text-card-foreground">
              {editingNews ? "Редактировать новость" : "Добавить новость"}
            </h2>
            <form onSubmit={handleNewsSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <Label>Заголовок</Label>
                <Input value={newsForm.title} onChange={(e) => setNewsForm({ ...newsForm, title: e.target.value })} required />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label>Текст</Label>
                <Textarea value={newsForm.content} onChange={(e) => setNewsForm({ ...newsForm, content: e.target.value })} rows={4} />
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" id="n-published" checked={newsForm.published} onChange={(e) => setNewsForm({ ...newsForm, published: e.target.checked })} />
                <Label htmlFor="n-published">Опубликовать</Label>
              </div>
              <div className="flex gap-2">
                <Button type="submit" className="bg-primary text-primary-foreground hover:bg-primary/90">
                  <Plus className="mr-2 h-4 w-4" />
                  {editingNews ? "Сохранить" : "Добавить"}
                </Button>
                {editingNews && (
                  <Button type="button" variant="outline" onClick={resetNewsForm}>
                    Отмена
                  </Button>
                )}
              </div>
            </form>
          </div>

          <div className="flex flex-col gap-3">
            {news.map((item) => (
              <div key={item.id} className="flex items-center justify-between rounded-lg border border-border bg-card p-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-card-foreground">{item.title}</span>
                    {item.published ? (
                      <span className="flex items-center gap-1 rounded bg-primary/10 px-2 py-0.5 text-xs text-primary"><Eye className="h-3 w-3" /> Опуб.</span>
                    ) : (
                      <span className="flex items-center gap-1 rounded bg-muted px-2 py-0.5 text-xs text-muted-foreground"><EyeOff className="h-3 w-3" /> Черновик</span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {new Date(item.created_at).toLocaleDateString("ru-RU")}
                  </p>
                </div>
                <div className="flex gap-1">
                  <Button variant="ghost" size="sm" onClick={() => editNews(item)}>
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => deleteNews(item.id)} className="text-destructive hover:text-destructive">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
            {news.length === 0 && (
              <p className="text-center text-muted-foreground py-8">Новостей пока нет. Добавьте первую новость выше.</p>
            )}
          </div>
        </TabsContent>

        {/* Contact Requests Tab */}
        <TabsContent value="contacts">
          <div className="flex flex-col gap-3">
            {contactRequests.map((req) => (
              <div key={req.id} className="rounded-lg border border-border bg-card p-4">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-card-foreground">{req.name}</span>
                  <span className="text-sm text-muted-foreground">
                    {new Date(req.created_at).toLocaleDateString("ru-RU")}
                  </span>
                </div>
                <div className="mt-1 flex flex-wrap gap-3 text-sm text-muted-foreground">
                  {req.phone && <span>{req.phone}</span>}
                  {req.email && <span>{req.email}</span>}
                </div>
                {req.message && (
                  <p className="mt-2 text-sm text-foreground">{req.message}</p>
                )}
              </div>
            ))}
            {contactRequests.length === 0 && (
              <p className="text-center text-muted-foreground py-8">Заявок пока нет.</p>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
