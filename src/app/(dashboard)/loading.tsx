import { HealthVaultLogo } from "@/components/health-vault-logo";

export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center h-[calc(100vh-10rem)] w-full">
      <div className="flex flex-col items-center gap-4">
        <HealthVaultLogo className="h-16 w-16" />
        <p className="text-muted-foreground animate-pulse">Loading your Health Vault...</p>
      </div>
    </div>
  );
}
