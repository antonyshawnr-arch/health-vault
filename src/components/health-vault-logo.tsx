import { HandHeart } from 'lucide-react';

export function HealthVaultLogo({ className }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center ${className}`}>
        <div className="relative flex items-center justify-center animate-float">
            <HandHeart className="h-16 w-16 text-primary" strokeWidth={1.5} />
        </div>
    </div>
  );
}
