"use client"

import { useState, type FormEvent, type ChangeEvent } from "react"
import { Send, Phone, Mail } from "lucide-react"

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    type: "sponsor",
    message: "",
  })

  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState("")

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError("")

    try {
      const response = await fetch("https://formspree.io/f/xaqwbpql", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          company: formData.company || "N/A",
          phone: formData.phone,
          email: formData.email,
          type: formData.type,
          message: formData.message,
        }),
      })

      if (response.ok) {
        setSubmitted(true)

        setTimeout(() => {
          setSubmitted(false)
          setFormData({
            name: "",
            company: "",
            phone: "",
            email: "",
            type: "sponsor",
            message: "",
          })
        }, 3000)
      } else {
        setError("Something went wrong. Please try again.")
      }
    } catch {
      setError("Network error. Please check your connection.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section
      id="contact-form"
      className="py-20 md:py-32 px-4 md:px-8 gradient-bg-green"
    >
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-black text-white mb-4 text-center">
          Get in <span className="text-[#CCF900]">Touch</span>
        </h2>
        <p className="text-center text-[#CCCCCC] mb-12 text-lg">
          Tell us about yourself and your collaboration idea
        </p>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <a
            href="https://wa.me/201016168600"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 p-6 bg-black/40 backdrop-blur-sm neon-border rounded-xl hover:bg-black/60 transition-all duration-300 group"
          >
            <div className="w-12 h-12 rounded-full bg-[#CCF900]/20 flex items-center justify-center group-hover:bg-[#CCF900]/30 transition">
              <Phone className="w-6 h-6 text-[#CCF900]" />
            </div>
            <div>
              <p className="text-[#999] text-sm">Phone</p>
              <p className="text-white font-bold">+20 101 61 68600</p>
            </div>
          </a>

          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=info@dstnationc.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 p-6 bg-black/40 backdrop-blur-sm neon-border rounded-xl hover:bg-black/60 transition-all duration-300 group"
          >
            <div className="w-12 h-12 rounded-full bg-[#CCF900]/20 flex items-center justify-center group-hover:bg-[#CCF900]/30 transition">
              <Mail className="w-6 h-6 text-[#CCF900]" />
            </div>
            <div>
              <p className="text-[#999] text-sm">Email</p>
              <p className="text-white font-bold">info@dstnationc.com</p>
            </div>
          </a>
        </div>

        {/* Success Message */}
        {submitted && (
          <div className="mb-8 p-4 bg-[#CCF900]/20 border border-[#CCF900] rounded-lg text-[#CCF900] text-center font-bold">
            Your application has been successfully submitted.
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mb-8 p-4 bg-red-500/20 border border-red-500 rounded-lg text-red-400 text-center font-bold">
            {error}
          </div>
        )}

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-6 neon-border rounded-2xl p-8 md:p-12 bg-black/40 backdrop-blur-sm"
        >
          <div className="grid md:grid-cols-2 gap-6">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-black/60 border border-[#3A3A3A] rounded-lg text-white placeholder-[#999] focus:border-[#CCF900] focus:outline-none"
            />
            <input
              type="text"
              name="company"
              placeholder="Company (Optional)"
              value={formData.company}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-black/60 border border-[#3A3A3A] rounded-lg text-white placeholder-[#999] focus:border-[#CCF900] focus:outline-none"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-black/60 border border-[#3A3A3A] rounded-lg text-white placeholder-[#999] focus:border-[#CCF900] focus:outline-none"
            />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-black/60 border border-[#3A3A3A] rounded-lg text-white placeholder-[#999] focus:border-[#CCF900] focus:outline-none"
            />
          </div>

          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-black/60 border border-[#3A3A3A] rounded-lg text-white focus:border-[#CCF900] focus:outline-none"
          >
            <option value="sponsor">Sponsor</option>
            <option value="vendor">Vendor</option>
            <option value="creator">Creator</option>
            <option value="event">Event</option>
            <option value="other">Other</option>
          </select>

          <textarea
            name="message"
            placeholder="Message"
            value={formData.message}
            onChange={handleChange}
            rows={5}
            required
            className="w-full px-4 py-3 bg-black/60 border border-[#3A3A3A] rounded-lg text-white placeholder-[#999] focus:border-[#CCF900] focus:outline-none resize-none"
          />

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full px-8 py-4 bg-[#CCF900] text-[#1C1C1C] font-bold text-lg rounded-lg hover:shadow-lg hover:shadow-[#CCF900]/50 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <Send className="w-5 h-5" />
            {isSubmitting
              ? "Sending..."
              : submitted
              ? "Sent Successfully ✓"
              : "Apply"}
          </button>
        </form>
      </div>
    </section>
  )
}
