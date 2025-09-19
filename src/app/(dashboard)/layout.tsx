import { AppHeader } from '@/components/app-header';
import { AppSidebarNav } from '@/components/app-sidebar-nav';
import { AppBottomNav } from '@/components/app-bottom-nav';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
      <aside className="fixed inset-y-0 left-0 z-10 hidden w-14 flex-col border-r bg-background sm:flex">
        <AppSidebarNav />
      </aside>
      <div className="flex flex-col sm:gap-4 sm:py-4 sm:pl-14">
        <AppHeader />
        <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8 pb-24 sm:pb-4">
          {children}
        </main>
      </div>
      <AppBottomNav />
    </div>
  );
}
