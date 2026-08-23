import { Metadata } from "next"
import Link from "next/link"
import { Info, GraduationCap } from "lucide-react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

export const metadata: Metadata = {
  title: "Fees & Scholarships | Shri Manjunath School of Nursing, Vaduj",
  description:
    "Year-wise fee structure, scholarships and financial aid available for the GNM Nursing program at Shri Manjunath School of Nursing, Vaduj.",
}

const feeRows = [
  { year: "2024–2025", fee: "₹55,000/-", tag: null },
  { year: "2025–2026", fee: "₹55,000/-", tag: null },
  { year: "2026–2027", fee: "₹55,000/-", tag: "Interim Fee — Subject to NDCSSS" },
]

const scholarships = [
  "Govt. of India Scholarship for SC/ST/OBC/SBC & Aspirants",
  "Government of Maharashtra SC/ST/OBC/SBC scholarships",
  "EBC concessions for economically weaker sections",
  "Minority scholarships (as per state norms)",
  "Institute merit-based fee concession for top scorers",
]

export default function FeesPage() {
  return (
    <main className="container mx-auto px-6 py-12">
      <h1 className="text-4xl md:text-5xl font-bold mb-2">Fees &amp; Scholarships</h1>
      <p className="text-lg text-muted-foreground mb-10">
        Transparent, year-wise fee structure
      </p>

      <p className="mb-12 max-w-3xl text-muted-foreground">
        Fees for 2025–26 and 2026–27 GNM batches. The 2026–27 interim fee is subject to
        NDCSSS. Final fees will be as per the institute's official notification at the
        time of admission.
      </p>

      {/* Annual Tuition Fees */}
      <section className="mb-12">
        <h2 className="text-2xl md:text-3xl font-bold mb-1">Annual Tuition Fees</h2>
        <p className="text-muted-foreground mb-6">Course: GNM Nursing (3 Years)</p>

        <div className="rounded-lg border border-border overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-amber-50 hover:bg-amber-50">
                <TableHead className="font-semibold text-foreground">Academic Year</TableHead>
                <TableHead className="font-semibold text-foreground">Annual Fees</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {feeRows.map((row) => (
                <TableRow key={row.year}>
                  <TableCell className="font-medium">
                    <div className="flex flex-wrap items-center gap-2">
                      {row.year}
                      {row.year === "2026–2027" && (
                        <Badge className="bg-amber-100 text-amber-900 hover:bg-amber-100 border-amber-200">
                          Current
                        </Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold">{row.fee}</span>
                      {row.tag && (
                        <span className="text-xs text-muted-foreground">{row.tag}</span>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="mt-6 bg-amber-50 border border-amber-200 rounded-lg p-6 flex gap-4">
          <Info className="h-5 w-5 text-amber-800 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold mb-2">Important Notes:</p>
            <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
              <li>Hostel fees are optional and charged separately.</li>
              <li>Fees are non-refundable except as per institute / state norms.</li>
              <li>Scholarship-eligible students may pay reduced or nil fees.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Financial Aid */}
      <section className="mb-12">
        <h2 className="text-2xl md:text-3xl font-bold mb-1">Financial Aid</h2>
        <p className="text-muted-foreground mb-6">Scholarships &amp; concessions</p>

        <div className="grid md:grid-cols-2 gap-6">
          <ul className="space-y-3">
            {scholarships.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <GraduationCap className="h-5 w-5 text-amber-800 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-6">
            <p className="mb-3">
              Eligible students are guided through the MahaDBT and other state portals
              for scholarship applications by our office staff.
            </p>
            <p className="text-sm font-medium text-amber-900">
              Govt. of India Scholarship available for SC / ST / OBC / SBC &amp;
              Aspirants — apply through official portals.
            </p>
          </div>
        </div>
      </section>

      <div className="bg-amber-50 border border-amber-200 p-6 rounded-lg">
        <h3 className="text-xl font-bold mb-4">Ready to Apply?</h3>
        <p className="mb-4">
          Register for GNM Admissions 2026–27 or reach out to our admissions office for
          fee-related queries.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/admissions">
            <button className="bg-amber-800 hover:bg-amber-900 text-white py-2 px-6 rounded-md transition-colors">
              Go to Admissions
            </button>
          </Link>
          <Link href="/contact">
            <button className="bg-white border border-amber-800 text-amber-800 hover:bg-amber-50 py-2 px-6 rounded-md transition-colors">
              Contact Us
            </button>
          </Link>
        </div>
      </div>
    </main>
  )
}
