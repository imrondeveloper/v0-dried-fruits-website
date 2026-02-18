"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

export function ContactForm() {
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    const form = e.currentTarget
    const formData = new FormData(form)

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          phone: formData.get("phone"),
          message: formData.get("message"),
        }),
      })
      if (res.ok) {
        setSuccess(true)
        form.reset()
      }
    } catch {
      // silently fail
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="rounded-lg bg-primary/10 p-6 text-center">
        <p className="text-lg font-medium text-primary">Спасибо за вашу заявку!</p>
        <p className="mt-2 text-sm text-muted-foreground">
          Наш специалист свяжется с вами в ближайшее время.
        </p>
        <Button
          variant="outline"
          className="mt-4"
          onClick={() => setSuccess(false)}
        >
          Отправить ещё
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="contact-name">Ваше имя</Label>
        <Input
          id="contact-name"
          name="name"
          placeholder="Введите ваше имя"
          required
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="contact-email">E-mail</Label>
        <Input
          id="contact-email"
          name="email"
          type="email"
          placeholder="example@mail.ru"
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="contact-phone">Телефон</Label>
        <Input
          id="contact-phone"
          name="phone"
          placeholder="+7 (___) ___-__-__"
          required
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="contact-message">Сообщение</Label>
        <Textarea
          id="contact-message"
          name="message"
          placeholder="Ваше сообщение..."
          rows={4}
        />
      </div>
      <Button type="submit" disabled={loading} className="bg-primary text-primary-foreground hover:bg-primary/90">
        {loading ? "Отправка..." : "Отправить заявку"}
      </Button>
    </form>
  )
}
