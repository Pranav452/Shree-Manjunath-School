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
type Candidate = { cet: string; sml: string; name: string; category: string; ssc: string; hsc: string; english: string }

const iqCandidates: Candidate[] = [
  { cet: "261118711", sml: "31891", name: "Dnyaneshwari Ravsaheb Sabale", category: "NT-D", ssc: "61.60%", hsc: "51.33%", english: "35" },
  { cet: "261116432", sml: "34963", name: "Siddhi Santosh Mohite", category: "NT-B", ssc: "61.40%", hsc: "42%", english: "35" },
  { cet: "261117429", sml: "36070", name: "Suvarna Kondiba Dhebe", category: "NT-C", ssc: "75.20%", hsc: "67%", english: "58" },
  { cet: "261116794", sml: "37847", name: "Sakshi Amar Bhosale", category: "SC", ssc: "62.40%", hsc: "49.33%", english: "35" },
  { cet: "261100054", sml: "37923", name: "Anuradha Parikshit More", category: "OPEN", ssc: "68.80%", hsc: "48.67%", english: "35" },
  { cet: "261116316", sml: "38207", name: "Aditi Rajendra Yamgar", category: "NT-C", ssc: "51.60%", hsc: "46.50%", english: "35" },
]

const stateCandidates: Candidate[] = [
  { cet: "261118711", sml: "29026", name: "Dnyaneshwari Ravsaheb Sabale", category: "NT-D", ssc: "61.60%", hsc: "51.33%", english: "35" },
  { cet: "261116432", sml: "31713", name: "Siddhi Santosh Mohite", category: "NT-B", ssc: "61.40%", hsc: "42%", english: "35" },
  { cet: "261117429", sml: "32666", name: "Suvarna Kondiba Dhebe", category: "NT-C", ssc: "75.20%", hsc: "67%", english: "58" },
  { cet: "261116794", sml: "34220", name: "Sakshi Amar Bhosale", category: "SC", ssc: "62.40%", hsc: "49.33%", english: "35" },
  { cet: "261100054", sml: "34284", name: "Anuradha Parikshit More", category: "OPEN", ssc: "68.80%", hsc: "48.67%", english: "35" },
  { cet: "261116316", sml: "34529", name: "Aditi Rajendra Yamgar", category: "NT-C", ssc: "51.60%", hsc: "46.50%", english: "35" },
]

const head = "font-semibold text-foreground whitespace-nowrap"

function MeritTable({ rows, quota }: { rows: Candidate[]; quota: string }) {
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
          {rows.map((c, i) => (
            <TableRow key={c.cet}>
              <TableCell>{i + 1}</TableCell>
              <TableCell>{c.cet}</TableCell>
              <TableCell>{c.sml}</TableCell>
              <TableCell className="font-medium whitespace-nowrap">{c.name}</TableCell>
              <TableCell>Female</TableCell>
              <TableCell>{quota}</TableCell>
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

function Signatories({ short = false }: { short?: boolean }) {
  return (
    <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-muted-foreground">
      {!short && <span>Administrative Dept.</span>}
      {!short && <span>Admission Cell Member</span>}
      <span>Admission Cell Nodal Officer</span>
      <span>Principal, Shri Manjunath School of Nursing, Vaduj, Tal-Khatav, Dist-Satara</span>
    </div>
  )
}

function AdmittedTable({ rows, quota }: { rows: Candidate[]; quota: string }) {
  return (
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
          {rows.map((c, i) => (
            <TableRow key={c.cet}>
              <TableCell>{i + 1}</TableCell>
              <TableCell>{c.cet}</TableCell>
              <TableCell>{c.sml}</TableCell>
              <TableCell className="font-medium whitespace-nowrap">{c.name}</TableCell>
              <TableCell>{c.category}</TableCell>
              <TableCell>{quota}</TableCell>
              <TableCell>{c.hsc}</TableCell>
              <TableCell></TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

function ListHeading({ title, lines }: { title: string; lines: string[] }) {
  return (
    <>
      <h2 className="text-2xl font-bold mb-1">{title}</h2>
      {lines.map((l) => (
        <p key={l} className="text-sm text-muted-foreground mb-1 last:mb-4">
          {l}
        </p>
      ))}
    </>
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
        Lists published for the Institute Level (I.Q. 15%) and State Quota admission rounds. See the{" "}
        <a href="/admissions#notification" className="text-amber-800 underline underline-offset-2 hover:text-amber-900">
          admission notification
        </a>{" "}
        for the full schedule.
      </p>

      <Tabs defaultValue="iq">
        <TabsList className="h-auto flex-wrap justify-start gap-1">
          <TabsTrigger value="iq">Institute Level (I.Q. 15%)</TabsTrigger>
          <TabsTrigger value="state">State Quota</TabsTrigger>
        </TabsList>

        {/* Institute Level */}
        <TabsContent value="iq" className="mt-6">
          <Tabs defaultValue="general">
            <TabsList className="h-auto flex-wrap justify-start gap-1">
              <TabsTrigger value="general">General Merit List</TabsTrigger>
              <TabsTrigger value="quota">Institutional Quota Merit List</TabsTrigger>
              <TabsTrigger value="admitted">Candidates Admitted (I.Q.)</TabsTrigger>
            </TabsList>

            <TabsContent value="general" className="mt-6">
              <ListHeading title="General Merit List" lines={["Date: 28/11/2026 · Time: 6.30 PM"]} />
              <MeritTable rows={iqCandidates} quota="I.Q" />
              <Signatories />
            </TabsContent>

            <TabsContent value="quota" className="mt-6">
              <ListHeading
                title="Institutional Quota Merit List"
                lines={["Quota: Institute Level (15%)", "Date: 28/11/2026 · Time: 6.30 PM"]}
              />
              <MeritTable rows={iqCandidates} quota="I.Q" />
              <Signatories />
            </TabsContent>

            <TabsContent value="admitted" className="mt-6">
              <ListHeading
                title="List of Candidates Admitted for I.Q."
                lines={["Selection List-1", "Date: 30/11/2026 · Time: 5.00 PM"]}
              />
              <AdmittedTable rows={iqCandidates} quota="I.Q" />
              <p className="mt-4 text-sm">
                This is to certify that the above 06 candidates are admitted for Institute Quota for
                First Year General Nursing and Midwifery AY 2026–27.
              </p>
              <Signatories />
            </TabsContent>
          </Tabs>
        </TabsContent>

        {/* State Quota */}
        <TabsContent value="state" className="mt-6">
          <Tabs defaultValue="general">
            <TabsList className="h-auto flex-wrap justify-start gap-1">
              <TabsTrigger value="general">General Merit List</TabsTrigger>
              <TabsTrigger value="quota">State Quota Merit List</TabsTrigger>
              <TabsTrigger value="admitted">Candidates Admitted (State Quota)</TabsTrigger>
            </TabsList>

            <TabsContent value="general" className="mt-6">
              <ListHeading title="General Merit List" lines={["Date: 28/11/2026 · Time: 6.30 PM"]} />
              <MeritTable rows={stateCandidates} quota="OPEN" />
              <Signatories short />
            </TabsContent>

            <TabsContent value="quota" className="mt-6">
              <ListHeading
                title="State Quota Merit List"
                lines={["Quota: State Quota", "Date: 28/11/2026 · Time: 6.30 PM"]}
              />
              <MeritTable rows={stateCandidates} quota="OPEN" />
              <Signatories short />
            </TabsContent>

            <TabsContent value="admitted" className="mt-6">
              <ListHeading
                title="List of Candidates Admitted for State Quota"
                lines={["Selection List-1", "Date: 28/11/2026 · Time: 7.00 PM"]}
              />
              <AdmittedTable rows={stateCandidates} quota="OPEN" />
              <p className="mt-4 text-sm">
                This is to certify that the above 06 candidates are admitted for Institute Level Round
                (State Quota) for First Year General Nursing and Midwifery AY 2026–27.
              </p>
              <Signatories short />
            </TabsContent>
          </Tabs>
        </TabsContent>
      </Tabs>
    </main>
  )
}
