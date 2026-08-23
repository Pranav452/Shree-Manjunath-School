"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { X } from "lucide-react"

const STORAGE_KEY = "smsn-admissions-banner-seen"

export default function AdmissionsBanner() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    try {
      if (!window.localStorage.getItem(STORAGE_KEY)) {
        setOpen(true)
      }
    } catch {
      // localStorage unavailable (e.g. privacy mode) — skip the banner silently
    }
  }, [])

  function dismiss() {
    setOpen(false)
    try {
      window.localStorage.setItem(STORAGE_KEY, "1")
    } catch {
      // ignore
    }
  }

  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admissions-banner-title"
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50"
      onClick={dismiss}
    >
      <div
        className="relative w-full max-w-md bg-white rounded-xl shadow-xl border border-amber-100 p-8 text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={dismiss}
          aria-label="Close"
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        <span className="inline-block bg-amber-100 text-amber-900 text-xs font-semibold tracking-wide uppercase px-3 py-1 rounded-full mb-4">
          Admissions Open
        </span>

        <h2 id="admissions-banner-title" className="text-2xl font-bold mb-2">
          Admissions are now open for 2026–27
        </h2>
        <p className="text-muted-foreground mb-6">
          Register today for the 3-year GNM Nursing program at Shri Manjunath School of
          Nursing, Vaduj.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/admissions" onClick={dismiss}>
            <button className="w-full sm:w-auto bg-amber-800 hover:bg-amber-900 text-white py-2.5 px-6 rounded-md transition-colors font-medium">
              Apply Now
            </button>
          </Link>
          <button
            onClick={dismiss}
            className="w-full sm:w-auto bg-white border border-border hover:bg-muted text-foreground py-2.5 px-6 rounded-md transition-colors font-medium"
          >
            Maybe Later
          </button>
        </div>
      </div>
    </div>
  )
}
