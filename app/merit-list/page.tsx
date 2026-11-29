import { Metadata } from "next"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export const metadata: Metadata = {
  title: "Merit Lists 2026–27 | Shri Manjunath School of Nursing, Vaduj",
  description:
    "General Merit List, Institutional Quota Merit List and List of Candidates Admitted for I.Q. (Selection List-1) for GNM 2026–27 at Shri Manjunath School of Nursing, Vaduj.",
}

// Transcribed from the institute's published lists (AY 2026-27, GNM).
const candidates = [
  { cet: "261118711", sml: "31891", name: "Dnyaneshwari Ravsaheb Sabale", category: "NT-D", ssc: "61.60%", hsc: "51.33%", english: "35" },
  { cet: "261116432", sml: "34963", name: "Siddhi Santosh Mohite", category: "NT-B", ssc: "61.40%", hsc: "42%", english: "35" },
  { cet: "261117429", sml: "36070", name: "Suvarna Kondiba Dhebe", category: "NT-C", ssc: "75.20%", hsc: "67%", english: "58" },
  { cet: "261116794", sml: "37847", name: "Sakshi Amar Bhosale", category: "SC", ssc: "62.40%", hsc: "49.33%", english: "35" },
  { cet: "261100054", sml: "37923", name: "Anuradha Parikshit More", category: "OPEN", ssc: "68.80%", hsc: "48.67%", english: "35" },
  { cet: "261116316", sml: "38207", name: "Aditi Rajendra Yamgar", category: "NT-C", ssc: "51.60%", hsc: "46.50%", english: "35" },
]

const head = "font-semibold text-foreground whitespace-nowrap"

function MeritTable() {
  return (
    <div className="rounded-lg border border-border overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-amber-50 hover:bg-amber-50">
            <TableHead className={head}>Sr. No.</TableHead>
            <TableHead className={head}>CET Cell Online Form No.</TableHead>
            <TableHead className={head}>SML</TableHead>
            <TableHead className={head}>Name of Candidate</TableHead>
            <TableHead className={head}>Gender</TableHead>
            <TableHead className={head}>Quota</TableHead>
            <TableHead className={head}>Category</TableHead>
            <TableHead className={head}>Total SSC Marks</TableHead>
            <TableHead className={head}>Total HSC Marks</TableHead>
            <TableHead className={head}>English Marks (out of 100)</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {candidates.map((c, i) => (
            <TableRow key={c.cet}>
              <TableCell>{i + 1}</TableCell>
              <TableCell>{c.cet}</TableCell>
              <TableCell>{c.sml}</TableCell>
              <TableCell className="font-medium whitespace-nowrap">{c.name}</TableCell>
              <TableCell>Female</TableCell>
              <TableCell>I.Q</TableCell>
              <TableCell>{c.category}</TableCell>
              <TableCell>{c.ssc}</TableCell>
              <TableCell>{c.hsc}</TableCell>
              <TableCell>{c.english}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

function Signatories() {
  return (
    <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-muted-foreground">
      <span>Administrative Dept.</span>
      <span>Admission Cell Member</span>
      <span>Admission Cell Nodal Officer</span>
      <span>Principal, Shri Manjunath School of Nursing, Vaduj, Tal-Khatav, Dist-Satara</span>
    </div>
  )
}

export default function MeritListPage() {
  return (
    <main className="container mx-auto px-6 py-12">
      <h1 className="text-4xl md:text-5xl font-bold mb-2">Merit Lists</h1>
      <p className="text-lg text-muted-foreground mb-2">
        Shri Manjunath School of Nursing, Vaduj · Course: GNM · Academic Year 2026–27
      </p>
      <p className="text-muted-foreground mb-10 max-w-3xl">
        Lists published under the Institute Level (I.Q. 15%) admission round. See the{" "}
        <a href="/admissions#notification" className="text-amber-800 underline underline-offset-2 hover:text-amber-900">
          admission notification
        </a>{" "}
        for the full schedule.
      </p>

      <Tabs defaultValue="general">
        <TabsList className="h-auto flex-wrap justify-start gap-1">
          <TabsTrigger value="general">General Merit List</TabsTrigger>
          <TabsTrigger value="quota">Institutional Quota Merit List</TabsTrigger>
          <TabsTrigger value="admitted">Candidates Admitted (I.Q.)</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="mt-6">
          <h2 className="text-2xl font-bold mb-1">General Merit List</h2>
          <p className="text-sm text-muted-foreground mb-4">Date: 28/11/2026 · Time: 6.30 PM</p>
          <MeritTable />
          <Signatories />
        </TabsContent>

        <TabsContent value="quota" className="mt-6">
          <h2 className="text-2xl font-bold mb-1">Institutional Quota Merit List</h2>
          <p className="text-sm text-muted-foreground mb-1">Quota: Institute Level (15%)</p>
          <p className="text-sm text-muted-foreground mb-4">Date: 28/11/2026 · Time: 6.30 PM</p>
          <MeritTable />
          <Signatories />
        </TabsContent>

        <TabsContent value="admitted" className="mt-6">
          <h2 className="text-2xl font-bold mb-1">List of Candidates Admitted for I.Q.</h2>
          <p className="text-sm text-muted-foreground mb-1">Selection List-1</p>
          <p className="text-sm text-muted-foreground mb-4">Date: 30/11/2026 · Time: 5.00 PM</p>
          <div className="rounded-lg border border-border overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-amber-50 hover:bg-amber-50">
                  <TableHead className={head}>Sr. No.</TableHead>
                  <TableHead className={head}>CET-Cell Application No.</TableHead>
                  <TableHead className={head}>SML</TableHead>
                  <TableHead className={head}>Name of Candidate</TableHead>
                  <TableHead className={head}>Student Category</TableHead>
                  <TableHead className={head}>Admitted Quota</TableHead>
                  <TableHead className={head}>Total HSC Marks</TableHead>
                  <TableHead className={head}>Remark</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {candidates.map((c, i) => (
                  <TableRow key={c.cet}>
                    <TableCell>{i + 1}</TableCell>
                    <TableCell>{c.cet}</TableCell>
                    <TableCell>{c.sml}</TableCell>
                    <TableCell className="font-medium whitespace-nowrap">{c.name}</TableCell>
                    <TableCell>{c.category}</TableCell>
                    <TableCell>I.Q</TableCell>
                    <TableCell>{c.hsc}</TableCell>
                    <TableCell></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <p className="mt-4 text-sm">
            This is to certify that the above 06 candidates are admitted for Institute Quota for
            First Year General Nursing and Midwifery AY 2026–27.
          </p>
          <Signatories />
        </TabsContent>
      </Tabs>
    </main>
  )
}
