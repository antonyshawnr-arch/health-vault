'use client';

import { HealthVaultLogo } from "@/components/health-vault-logo";
import { useTranslation } from "@/hooks/use-translation";

export default function Loading() {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col items-center justify-center h-[calc(100vh-10rem)] w-full">
      <div className="flex flex-col items-center gap-4">
        <HealthVaultLogo className="h-16 w-16" />
        <p className="text-muted-foreground animate-pulse">{t('loadingYourHealthVault')}</p>
      </div>
    </div>
  );
}
