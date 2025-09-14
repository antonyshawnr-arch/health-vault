import { UserCircle } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { sampleMedicalRecords, sampleUser } from '@/lib/data';

export default function RecordsPage() {
  return (
    <Tabs defaultValue="all">
      <div className="flex items-center">
        <TabsList>
          <TabsTrigger value="all">All Records</TabsTrigger>
          <TabsTrigger value="reports">Lab Reports</TabsTrigger>
          <TabsTrigger value="prescriptions">Prescriptions</TabsTrigger>
          <TabsTrigger value="notes">Consultations</TabsTrigger>
        </TabsList>
      </div>
      <div className="grid gap-4 md:gap-8 lg:grid-cols-3 mt-4">
        <div className="lg:col-span-2">
            <TabsContent value="all">
                <RecordsTable records={sampleMedicalRecords} title="All Medical Records" description="A complete history of your medical interactions."/>
            </TabsContent>
            <TabsContent value="reports">
                <RecordsTable records={sampleMedicalRecords.filter(r => r.type === 'Lab Report')} title="Lab Reports" description="Your history of lab tests and results."/>
            </TabsContent>
             <TabsContent value="prescriptions">
                <RecordsTable records={sampleMedicalRecords.filter(r => r.type === 'Prescription')} title="Prescriptions" description="All prescriptions issued by your doctors."/>
            </TabsContent>
            <TabsContent value="notes">
                <RecordsTable records={sampleMedicalRecords.filter(r => r.type === 'Consultation Note')} title="Consultation Notes" description="Notes and summaries from your doctor visits."/>
            </TabsContent>
        </div>
        <div className="lg:col-span-1">
            <Card>
                <CardHeader>
                    <CardTitle className='flex items-center gap-2'><UserCircle className='w-6 h-6' /> Patient Details</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-4 text-sm">
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">Name</span>
                        <span className="font-medium">{sampleUser.name}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">Date of Birth</span>
                        <span className="font-medium">{sampleUser.dob}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">Blood Type</span>
                        <span className="font-bold text-lg">{sampleUser.bloodType}</span>
                    </div>
                     <div className="flex justify-between items-start">
                        <span className="text-muted-foreground pt-1">Allergies</span>
                        <div className="flex flex-wrap gap-1 justify-end">
                            {sampleUser.allergies.map(a => <Badge key={a} variant="secondary">{a}</Badge>)}
                        </div>
                    </div>
                    <div className="flex justify-between items-start">
                        <span className="text-muted-foreground pt-1">Conditions</span>
                         <div className="flex flex-wrap gap-1 justify-end">
                            {sampleUser.conditions.map(c => <Badge key={c} variant="outline">{c}</Badge>)}
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </Tabs>
  );
}

function RecordsTable({records, title, description}: {records: typeof sampleMedicalRecords, title: string, description: string}) {
    return (
        <Card>
            <CardHeader>
              <CardTitle>{title}</CardTitle>
              <CardDescription>{description}</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Details</TableHead>
                    <TableHead>Provider</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {records.map((record) => (
                    <TableRow key={record.id}>
                      <TableCell className="font-medium">{record.date}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{record.type}</Badge>
                      </TableCell>
                      <TableCell>{record.title}</TableCell>
                      <TableCell>
                        <div className="font-medium">{record.doctor}</div>
                        <div className="text-sm text-muted-foreground">{record.hospital}</div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
    )
}
