import { useState } from "react";
import type { FormEvent } from "react";
import { Button } from "../features/button";
import { Card } from "../features/card";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log(form);
  };

  return (
    <section id="contact" className="py-16 max-w-2xl mx-auto px-4 sm:px-6">
      <h2 className="text-2xl sm:text-3xl font-bold mb-6">Get in Touch</h2>
      <Card>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            className="w-full border rounded-lg px-4 py-2"
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            className="w-full border rounded-lg px-4 py-2"
            placeholder="Email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <textarea
            className="w-full border rounded-lg px-4 py-2"
            placeholder="Message"
            rows={4}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          />
          <Button type="submit" className="w-full sm:w-auto">Send Message</Button>
        </form>
      </Card>
    </section>
  );
}