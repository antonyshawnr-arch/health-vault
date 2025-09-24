'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useState, Suspense } from 'react';
import { CreditCard, Lock, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { sampleDoctors } from '@/lib/data';

function PaymentPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  
  const doctorId = searchParams.get('doctorId');
  const amount = searchParams.get('amount');

  const [isLoading, setIsLoading] = useState(false);
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');

  const doctor = sampleDoctors.find(d => d.id === doctorId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate payment processing
    setTimeout(() => {
      setIsLoading(false);
      toast({
        title: 'Payment Successful',
        description: `Your payment of ₹${amount} has been processed.`,
      });
      // Redirect to the video call page
      router.push(`/telemedicine/${doctorId}`);
    }, 2000);
  };
  
  if (!doctor || !amount) {
      return (
          <div className="flex items-center justify-center h-full">
            <Card>
              <CardHeader>
                <CardTitle>Invalid Request</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Consultation details are missing. Please go back and select a doctor.</p>
                <Button onClick={() => router.push('/telemedicine')} className="mt-4">Go Back</Button>
              </CardContent>
            </Card>
          </div>
      )
  }

  return (
    <div className="flex items-center justify-center py-12">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader>
          <CardTitle>Complete Your Payment</CardTitle>
          <CardDescription>
            You are paying for a consultation with Dr. {doctor.name}.
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="grid gap-6">
            <div className="flex items-center justify-between text-2xl font-bold font-headline">
              <span>Total Amount:</span>
              <span>₹{amount}</span>
            </div>
            <div className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="card-name">Name on Card</Label>
                <Input id="card-name" placeholder="Priya Sharma" required value={cardName} onChange={(e) => setCardName(e.target.value)} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="card-number">Card Number</Label>
                <div className="relative">
                  <Input id="card-number" placeholder="0000 0000 0000 0000" required value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} />
                  <CreditCard className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="expiry">Expiry Date</Label>
                  <Input id="expiry" placeholder="MM/YY" required value={expiry} onChange={(e) => setExpiry(e.target.value)} />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="cvv">CVV</Label>
                  <Input id="cvv" placeholder="123" required value={cvv} onChange={(e) => setCvv(e.target.value)} />
                </div>
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
              {isLoading ? <Loader2 className="animate-spin" /> : <> <Lock className="mr-2 h-4 w-4" /> Pay ₹{amount} Securely</>}
            </Button>
            <p className="text-xs text-muted-foreground text-center">
              Your payment is processed securely. You will be redirected to the call after payment.
            </p>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}


export default function PaymentPage() {
    return (
        <Suspense fallback={<div>Loading payment details...</div>}>
            <PaymentPageContent />
        </Suspense>
    )
}
