import { Phone, Mail, Globe } from "lucide-react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

// Transcribed from the institute's official Admission Notification (AY 2026-27).
// Sr. No. 4 is absent in the source notice and is kept that way.
const schedule: { no: number; activity: string; dates: string; bold?: boolean }[] = [
  {
    no: 1,
    activity:
      "Online Registration and Session Apply. 1. Candidate who registered previously need not register again. 2. Candidate who fails to upload and submit the document previously can upload & submit the document.",
    dates: "25/11/2026 to 26/11/2026 Upto 05.00 pm",
  },
  {
    no: 2,
    activity:
      "Payment of Registration Fees through Online Payment Gateway (A candidate will be treated as registered for the process only after successful Payment of the fees.)",
    dates: "25/11/2026 to 26/11/2026 Upto 05.00 pm",
    bold: true,
  },
  {
    no: 3,
    activity:
      "Uploading and submitting of colored scanned copy of all Original Requisite Documents on portal. (Candidates who fail to upload requisite documents will not be considered for the admission process from the claimed category or their form will be rejected). It is mandatory to click ‘submit’ after uploading of all documents.",
    dates: "25/11/2026 to 26/11/2026 Upto 05.00 pm",
    bold: true,
  },
  {
    no: 5,
    activity:
      "Publication of combined Registered candidate list and Provisional merit list of registered candidates.",
    dates: "26/11/2026",
    bold: true,
  },
  {
    no: 6,
    activity:
      "Publication of Seat Matrix for Institutional Level Round and Provisional List of Eligible candidates for Institutional Level round. Candidate who have joined status upto 24/11/2026 are not eligible for Institute Level Round.",
    dates: "26/11/2026",
  },
  {
    no: 7,
    activity:
      "The eligible desirous candidate must apply in person/any person to respective college.",
    dates: "27/11/2026 to 28/11/2026",
  },
  {
    no: 8,
    activity:
      "Publication of General Merit List and Quota Wise Merit list, Selection List-1 and Wait List separately at notice board and the web site of respective Colleges.",
    dates: "28/11/2026 After 06.30 pm",
  },
  {
    no: 9,
    activity:
      "Physical Joining and Filling Status Retention of candidates from Selection List-1 dated 28/11/2026 by submitting all original Documents & payment of Requisite Fees by DD/ Cheque.",
    dates: "23/10/2024 to 25/10/2024 upto 05.30 pm",
  },
  {
    no: 10,
    activity:
      "Publication of Joined candidate list, Selection List-2 and wait list separately on the notice board and website of the respective college.",
    dates: "29/11/2026 Upto 05.30 pm",
  },
  {
    no: 11,
    activity:
      "Physical Joining of candidates from Selection List-2 dated 25/10/2024 by submitting all original Documents & payment of Requisite Fees by DD/ Cheque. Candidates can pay by Cheque on Holidays to be replaced with DD on next working day.",
    dates: "26/10/2024 to 28/10/2024 upto 05.30 pm",
  },
  {
    no: 12,
    activity:
      "Publication of Residual vacancy at notice board and the web site of respective Colleges.",
    dates: "29/11/2026",
  },
  {
    no: 13,
    activity:
      "Reporting of eligible candidates with Original Documents and Requisite Fees to college for Residual Vacancy. Candidates should enquire with the college regarding mode of payment of fees in advance to avoid last minute trouble. (The candidates from wait list as well general list published by CET CELL can report)",
    dates: "30/11/2026 Upto 02.30 pm",
  },
  {
    no: 14,
    activity:
      "Filling of Residual Vacancy from reported eligible candidates from list published on the website on the basis of merit.",
    dates: "30/11/2026 02.30 pm onwords",
  },
  {
    no: 15,
    activity: "Reporting of admitted candidates in College Feedback Module.",
    dates: "30/11/2026",
  },
  {
    no: 16,
    activity:
      "Cut-off date of admission for ANM & GNM Course for Academic Year 2026-27 as per Indian Nursing Council.",
    dates: "30/11/2026",
  },
]

export default function AdmissionNotification() {
  return (
    <section id="notification" className="container mx-auto px-6 py-16">
      <div className="max-w-4xl mx-auto">
        <p className="text-sm text-muted-foreground mb-1">
          Netaji Subhashchandra Bose Charitable Trust, Mayani
        </p>
        <h2 className="text-2xl md:text-3xl font-bold mb-2">
          Admission Notification — AY 2026–27
        </h2>
        <p className="text-muted-foreground mb-2">
          Shri Manjunath School of Nursing, Vaduj (GNM) · Tal-Khatav, Dist-Satara
        </p>
        <p className="text-sm text-muted-foreground mb-8">
          DMER Code: G1428 · MSBNPE Code: 1428
        </p>

        {/* NRI seats */}
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-6 mb-12">
          <h3 className="text-xl font-bold mb-2">
            Admissions open for Institute level Round of GNM Nursing 2026–27
          </h3>
          <p className="font-semibold text-amber-900 mb-3">NRI — 06 Seats</p>
          <p className="mb-2">
            The schedule of interview and selection will be done as per Notice No. 07
            (MH-B.Sc. Nursing) dated 17/11/2026, subject to changes made by MAHA CET Cell.
          </p>
          <p className="mb-2">
            Interested candidates can apply for the above seats in person / any person
            with the application format published by MAHA CET Cell.
          </p>
          <p className="text-sm text-muted-foreground">
            For any query refer to the State CET Cell Maharashtra website.
          </p>
        </div>

        {/* IQ 15% schedule */}
        <h3 className="text-xl md:text-2xl font-bold mb-1">
          GNM Nursing 2026–27 — Admission of Institute Level (I.Q. 15%) Seats
        </h3>
        <p className="font-semibold text-amber-900 mb-6">IQ 15% — 06 Seats</p>

        <div className="rounded-lg border border-border overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-amber-50 hover:bg-amber-50">
                <TableHead className="w-16 font-semibold text-foreground">Sr. No</TableHead>
                <TableHead className="font-semibold text-foreground">Activity</TableHead>
                <TableHead className="w-56 font-semibold text-foreground">Dates</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {schedule.map((row) => (
                <TableRow key={row.no}>
                  <TableCell className="align-top">{row.no}</TableCell>
                  <TableCell className={`align-top ${row.bold ? "font-semibold" : ""}`}>
                    {row.activity}
                  </TableCell>
                  <TableCell className={`align-top ${row.bold ? "font-semibold" : ""}`}>
                    {row.dates}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <p className="mt-4 font-semibold">
          As per CET Cell website Notice No: 07 dated 17/11/2026
        </p>

        {/* Contact */}
        <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap gap-x-8 gap-y-3 text-sm">
          <span className="flex items-center gap-2">
            <Phone className="h-4 w-4 text-amber-800" />
            7517045431 / 7385425431 / 7385685431
          </span>
          <a
            href="mailto:netajibose2018@gmail.com"
            className="flex items-center gap-2 hover:text-amber-800"
          >
            <Mail className="h-4 w-4 text-amber-800" />
            netajibose2018@gmail.com
          </a>
          <a
            href="https://www.smsn.in"
            className="flex items-center gap-2 hover:text-amber-800"
          >
            <Globe className="h-4 w-4 text-amber-800" />
            www.smsn.in
          </a>
        </div>
      </div>
    </section>
  )
}
