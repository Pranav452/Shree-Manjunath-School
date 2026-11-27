import { Metadata } from "next"
import Link from "next/link"
import { AdmissionForm } from "@/components/ui/AdmissionForm"
import AdmissionNotification from "@/components/sections/admission-notification"

export const metadata: Metadata = {
  title: "Admissions 2026–27 | Shri Manjunath School of Nursing, Vaduj",
  description:
    "Apply online for GNM Admission 2026–27 at Shri Manjunath School of Nursing, Vaduj.",
}

export default function AdmissionsPage() {
  return (
    <main>
      {/* Hero */}
      <section className="bg-amber-50 border-b border-amber-100">
        <div className="container mx-auto px-6 py-16 text-center">
          <span className="inline-block bg-amber-100 text-amber-900 text-sm font-medium px-3 py-1 rounded-full mb-4">
            Admissions 2026–27
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Begin your journey into nursing
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Apply online or download the application form to secure your seat in the
            3-year GNM program.
          </p>
          <a href="#register">
            <button className="bg-amber-800 hover:bg-amber-900 text-white py-3 px-8 rounded-md transition-colors font-medium">
              Apply Now
            </button>
          </a>
        </div>
      </section>

      <AdmissionNotification />

      {/* Registration */}
      <section id="register" className="container mx-auto px-6 py-16">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">Online Registration</h2>
          <p className="text-muted-foreground mb-10">
            Fill out the form below to register your interest for GNM Admission 2026–27.
          </p>

          <div className="rounded-lg border border-border shadow-sm p-6 md:p-10">
            <h3 className="text-xl font-bold mb-1">Online Registration 2026-27</h3>
            <p className="text-muted-foreground mb-8">
              Fill in your details accurately to register for the GNM program.
            </p>

            <AdmissionForm />
          </div>
        </div>
      </section>

      {/* Fees + contact cross-link */}
      <section className="container mx-auto px-6 pb-16">
        <div className="max-w-3xl mx-auto bg-amber-50 border border-amber-200 p-6 rounded-lg">
          <h3 className="text-xl font-bold mb-4">Have questions about fees?</h3>
          <p className="mb-4">
            View our full year-wise fee structure and available scholarships, or reach
            out to our admissions office directly.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/fees">
              <button className="bg-amber-800 hover:bg-amber-900 text-white py-2 px-6 rounded-md transition-colors">
                View Fees &amp; Scholarships
              </button>
            </Link>
            <Link href="/contact">
              <button className="bg-white border border-amber-800 text-amber-800 hover:bg-amber-50 py-2 px-6 rounded-md transition-colors">
                Contact Admissions
              </button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
