import { HandHeart } from 'lucide-react';
import { cn } from '@/lib/utils';

export function HealthVaultLogo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center h-16 w-16", className)}>
        <div className="relative flex items-center justify-center animate-float">
            <HandHeart className="h-full w-full text-primary" strokeWidth={1.5} />
        </div>
    </div>
  );
}
