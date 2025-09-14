import { Phone, ShieldAlert } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { sampleUser } from '@/lib/data';

export default function EmergencyPage() {
  return (
    <div className="flex flex-col items-center justify-center p-4 min-h-[calc(100vh-10rem)]">
      <Card className="w-full max-w-2xl border-destructive border-2 shadow-2xl shadow-destructive/20">
        <CardHeader className="bg-destructive text-destructive-foreground text-center p-4 rounded-t-lg">
          <div className="flex items-center justify-center gap-2">
            <ShieldAlert className="h-8 w-8" />
            <CardTitle className="text-3xl font-bold font-body">EMERGENCY INFORMATION</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="p-6 md:p-8 grid gap-6">
          <div className="text-center">
            <p className="text-sm uppercase tracking-widest text-muted-foreground">Patient Name</p>
            <p className="font-headline text-4xl font-bold">{sampleUser.name}</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6 text-center">
            <div className="bg-muted p-4 rounded-lg">
              <p className="text-sm uppercase tracking-widest text-muted-foreground">Blood Type</p>
              <p className="text-7xl font-extrabold text-destructive">{sampleUser.bloodType}</p>
            </div>
            <div className="bg-muted p-4 rounded-lg">
               <p className="text-sm uppercase tracking-widest text-muted-foreground">Date of Birth</p>
              <p className="text-4xl font-bold">{sampleUser.dob}</p>
            </div>
          </div>

          <div>
             <h3 className="font-headline font-semibold text-lg mb-2">Critical Information</h3>
            <div className="grid gap-2">
                <div className="flex items-start gap-3">
                  <div className="font-semibold text-muted-foreground w-28">Allergies:</div>
                  <div className="flex flex-wrap gap-2">
                    {sampleUser.allergies.map(allergy => <Badge variant="destructive" key={allergy}>{allergy}</Badge>)}
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="font-semibold text-muted-foreground w-28">Conditions:</div>
                  <div className="flex flex-wrap gap-2">
                    {sampleUser.conditions.map(condition => <Badge variant="secondary" key={condition}>{condition}</Badge>)}
                  </div>
                </div>
                 <div className="flex items-start gap-3">
                  <div className="font-semibold text-muted-foreground w-28">Medications:</div>
                  <p>{sampleUser.medications.join(', ')}</p>
                </div>
            </div>
          </div>
          
          <div>
            <h3 className="font-headline font-semibold text-lg mb-2 flex items-center gap-2"><Phone className="h-5 w-5" /> Emergency Contacts</h3>
            <div className="grid gap-4">
              {sampleUser.emergencyContacts.map(contact => (
                <div key={contact.phone} className="p-4 border rounded-lg flex justify-between items-center">
                  <div>
                    <p className="font-bold">{contact.name}</p>
                    <p className="text-sm text-muted-foreground">{contact.relationship}</p>
                  </div>
                  <p className="font-mono font-semibold text-lg">{contact.phone}</p>
                </div>
              ))}
            </div>
          </div>

        </CardContent>
      </Card>
    </div>
  );
}
