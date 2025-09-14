'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ScanFace, CheckCircle, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import { Progress } from '@/components/ui/progress';

export default function FaceLockPage() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [scanStatus, setScanStatus] = useState<'scanning' | 'success' | 'idle'>('idle');
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    const getCameraPermission = async () => {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setHasCameraPermission(false);
        toast({
            variant: 'destructive',
            title: 'Unsupported Browser',
            description: 'Your browser does not support camera access.',
        });
        return;
      }
      
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        setHasCameraPermission(true);

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'Please enable camera permissions in your browser settings to use this feature.',
        });
      }
    };

    getCameraPermission();
    
    // Cleanup function to stop the camera stream
    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    };

  }, [toast]);

  const handleScan = () => {
    if (!hasCameraPermission) {
       toast({
          variant: 'destructive',
          title: 'Cannot Scan',
          description: 'Camera access is required for face lock.',
        });
      return;
    }

    setIsScanning(true);
    setScanStatus('scanning');
    setScanProgress(0);

    const interval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setScanStatus('success');
          setTimeout(() => router.push('/dashboard'), 1000);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };
  
  const getStatusContent = () => {
      switch(scanStatus) {
          case 'scanning':
              return { icon: <ScanFace className="h-10 w-10 text-primary animate-pulse" />, text: 'Scanning...' };
          case 'success':
              return { icon: <CheckCircle className="h-10 w-10 text-green-500" />, text: 'Access Granted!' };
          default:
              return { icon: <ScanFace className="h-10 w-10 text-muted-foreground" />, text: 'Ready to Scan' };
      }
  }
  
  const {icon, text} = getStatusContent();


  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/40 p-4">
      <Card className="w-full max-w-md shadow-2xl">
        <CardHeader className="text-center">
          <CardTitle>Biometric Sign In</CardTitle>
          <CardDescription>Position your face within the frame to sign in.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="relative aspect-square w-full overflow-hidden rounded-lg border bg-background">
            <video ref={videoRef} className="h-full w-full object-cover" autoPlay muted playsInline />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center">
                 <div className="w-64 h-80 border-4 border-dashed border-primary/50 rounded-xl " />
            </div>
             {scanStatus !== 'idle' && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm gap-4">
                    {icon}
                    <p className="text-lg font-medium text-white">{text}</p>
                    <Progress value={scanProgress} className="w-3/4" />
                </div>
            )}
          </div>
          
           {hasCameraPermission === false && (
              <Alert variant="destructive">
                <XCircle className="h-4 w-4" />
                <AlertTitle>Camera Access Required</AlertTitle>
                <AlertDescription>
                  Please allow camera access in your browser to use this feature.
                </AlertDescription>
              </Alert>
            )}

          <Button onClick={handleScan} disabled={isScanning || hasCameraPermission === false} size="lg" className="w-full">
            <ScanFace className="mr-2 h-5 w-5" />
            {isScanning ? 'Verifying...' : 'Scan Face'}
          </Button>
          <Button variant="link" onClick={() => router.push('/')}>
            Back to Login
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
