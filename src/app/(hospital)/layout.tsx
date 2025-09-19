import { Hospital, LogOut } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { HealthVaultLogo } from "@/components/health-vault-logo";

export default function HospitalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
      <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background px-6">
        <Link href="/hospital" className="flex items-center gap-2 font-semibold">
          <Hospital className="h-6 w-6 text-primary" />
          <span>Hospital Portal</span>
        </Link>
        <div className="ml-auto flex items-center gap-4">
          <span className="text-sm text-muted-foreground hidden sm:inline-block">Apollo Hospital, Kochi</span>
          <Button asChild variant="outline">
            <Link href="/">
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Link>
          </Button>
        </div>
      </header>
      <main className="flex-1 p-4 sm:p-6">{children}</main>
    </div>
  );
}
