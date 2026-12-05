import { EmployerHeader } from "@/components/layout/employer-header";
import { SiteFooter } from "@/components/layout/site-footer";

export default function EmployerLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <EmployerHeader />
      <main id="main" className="flex-1">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
