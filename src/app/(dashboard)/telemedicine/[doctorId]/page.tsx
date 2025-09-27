'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Mic, MicOff, PhoneOff, Video, VideoOff, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import { sampleDoctors } from '@/lib/data';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { placeholderImages } from '@/lib/placeholder-images';
import { useTranslation } from '@/hooks/use-translation';

export default function VideoCallPage() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  
  const router = useRouter();
  const params = useParams();
  const { doctorId } = params;
  const { toast } = useToast();
  const { t } = useTranslation();

  const doctor = sampleDoctors.find(d => d.id === doctorId);

  const getDoctorAvatar = (id: string) => {
    const placeholder = placeholderImages.find(p => p.id === `doctor-avatar-${id.replace('doc','' )}`);
    return placeholder?.imageUrl || `https://picsum.photos/seed/${id}/100/100`;
  }

  useEffect(() => {
    const getCameraPermission = async () => {
       if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setHasCameraPermission(false);
        toast({
            variant: 'destructive',
            title: t('unsupportedBrowser'),
            description: t('cameraNotSupported'),
        });
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        setHasCameraPermission(true);

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: t('cameraAccessDenied'),
          description: t('enableCameraAccess'),
        });
      }
    };

    getCameraPermission();

    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [toast, t]);
  
  const toggleMute = () => {
      setIsMuted(!isMuted);
      if(videoRef.current && videoRef.current.srcObject){
          const stream = videoRef.current.srcObject as MediaStream;
          stream.getAudioTracks().forEach(track => track.enabled = isMuted);
      }
  }

  const toggleVideo = () => {
      setIsVideoOff(!isVideoOff);
      if(videoRef.current && videoRef.current.srcObject){
          const stream = videoRef.current.srcObject as MediaStream;
          stream.getVideoTracks().forEach(track => track.enabled = isVideoOff);
      }
  }

  const endCall = () => {
    router.push('/telemedicine');
  };

  if (!doctor) {
    return (
      <div className="flex items-center justify-center h-full">
        <Card>
          <CardHeader>
            <CardTitle>{t('doctorNotFound')}</CardTitle>
          </CardHeader>
          <CardContent>
            <p>{t('doctorNotFoundDescription')}</p>
            <Button onClick={() => router.push('/telemedicine')} className="mt-4">{t('goBack')}</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex h-[calc(100vh-8rem)] w-full flex-col items-center justify-center bg-black text-white p-4">
      <div className="relative w-full h-full grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Doctor's Video */}
        <div className="relative flex items-center justify-center bg-muted/20 rounded-lg overflow-hidden">
            <div className="absolute top-4 left-4 text-sm bg-black/50 px-2 py-1 rounded-md">Dr. {doctor.name}</div>
            <Avatar className="h-40 w-40">
                <AvatarImage src={getDoctorAvatar(doctor.id)} alt={doctor.name} />
                <AvatarFallback><User className="h-20 w-20" /></AvatarFallback>
            </Avatar>
        </div>

        {/* User's Video */}
        <div className="relative flex items-center justify-center bg-muted/20 rounded-lg overflow-hidden">
          <video ref={videoRef} className={`w-full h-full object-cover ${isVideoOff ? 'hidden' : 'block'}`} autoPlay muted playsInline />
          {isVideoOff && (
            <div className="flex flex-col items-center gap-2">
                <User className="h-24 w-24 text-muted-foreground"/>
                <p>{t('yourVideoIsOff')}</p>
            </div>
          )}
          <div className="absolute top-4 left-4 text-sm bg-black/50 px-2 py-1 rounded-md">You</div>
           {hasCameraPermission === false && (
              <Alert variant="destructive" className="absolute bottom-4 left-4 right-4 w-auto">
                <AlertTitle>{t('cameraAccessRequired')}</AlertTitle>
                <AlertDescription>
                  {t('allowCameraAccess')}
                </AlertDescription>
              </Alert>
            )}
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 p-3 bg-background/80 backdrop-blur-md rounded-full">
        <Button variant="ghost" size="icon" className="rounded-full h-14 w-14 hover:bg-white/20" onClick={toggleMute}>
          {isMuted ? <MicOff className="h-6 w-6" /> : <Mic className="h-6 w-6" />}
        </Button>
        <Button variant="ghost" size="icon" className="rounded-full h-14 w-14 hover:bg-white/20" onClick={toggleVideo}>
          {isVideoOff ? <VideoOff className="h-6 w-6" /> : <Video className="h-6 w-6" />}
        </Button>
        <Button variant="destructive" size="icon" className="rounded-full h-16 w-16" onClick={endCall}>
          <PhoneOff className="h-7 w-7" />
        </Button>
      </div>
    </div>
  );
}
