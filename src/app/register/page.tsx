'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { HealthVaultLogo } from '@/components/health-vault-logo';
import Link from 'next/link';

export default function RegisterPage() {
  const router = useRouter();

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would handle form submission to your backend here.
    // For now, we'll just navigate to the dashboard.
    router.push('/dashboard');
  };

  return (
    <main className="relative flex min-h-screen w-full flex-col items-center justify-center bg-background p-4 py-8">
      <div className="login-background absolute inset-0 z-0" />
      <div className="z-10 mb-4 flex flex-col items-center gap-3 text-foreground">
        <HealthVaultLogo />
        <h1 className="font-headline text-3xl font-bold tracking-tight">Create Your Account</h1>
        <p className="text-sm text-muted-foreground">Join Health Vault today.</p>
      </div>
      <Card className="z-10 w-full max-w-2xl shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl">Registration</CardTitle>
          <CardDescription>
            Fill out the form below to create your secure health passport.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleRegister} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="grid gap-2">
              <Label htmlFor="fullName">Full Name</Label>
              <Input id="fullName" placeholder="Priya Sharma" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="dob">Date of Birth</Label>
              <Input id="dob" type="date" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="userId">User ID</Label>
              <Input id="userId" placeholder="Passport or Aadhaar No." required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="bloodType">Blood Type</Label>
              <Input id="bloodType" placeholder="e.g. O+" />
            </div>
            <div className="grid gap-2 md:col-span-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" required />
            </div>
            <div className="grid gap-2 md:col-span-2">
              <Label htmlFor="confirmPassword">Confirm Password</Label>
              <Input id="confirmPassword" type="password" required />
            </div>
             <div className="md:col-span-2 mt-4">
                 <Button type="submit" className="w-full" size="lg">
                    Create Account
                </Button>
            </div>
             <div className="md:col-span-2 text-center text-sm text-muted-foreground">
                Already have an account?{' '}
                <Link href="/" className="font-semibold text-primary underline-offset-4 hover:underline">
                    Sign In
                </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </main>
  );
}
