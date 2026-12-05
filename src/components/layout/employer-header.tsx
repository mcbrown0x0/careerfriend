"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Building2, Menu, PlusCircle, Search, Settings } from "lucide-react";
import { cn } from "@/lib/utils";
import { employerNav } from "@/config/site";
import { companies, DEMO_EMPLOYER_COMPANY_ID } from "@/data/companies";
import { Logo } from "./logo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogTitle, SheetContent } from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const company = companies[DEMO_EMPLOYER_COMPANY_ID];

export function EmployerHeader() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const items = [...employerNav, { label: "Post a Job", href: "/employers/post-job" }];

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-white">
      <div className="mx-auto flex h-16 w-full max-w-[1400px] items-center gap-2 px-3 sm:px-5 lg:h-[68px]">
        <Logo href="/employers" className="mr-2" />
        <Badge variant="neutral" className="hidden sm:inline-flex">
          Employers
        </Badge>

        <nav aria-label="Employer" className="ml-2 hidden h-full items-stretch gap-1 lg:flex">
          {items.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative flex items-center px-3 text-sm font-medium text-foreground/80 transition-colors hover:text-primary",
                  active && "font-semibold text-primary",
                )}
              >
                {item.label}
                {active && <span className="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-primary" />}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-1.5">
          <Button asChild size="sm" className="hidden sm:inline-flex lg:hidden">
            <Link href="/employers/post-job">
              <PlusCircle className="h-4 w-4" aria-hidden="true" /> Post a Job
            </Link>
          </Button>

          <Button asChild variant="ghost" size="sm" className="hidden md:inline-flex">
            <Link href="/jobs">
              <Search className="h-4 w-4" aria-hidden="true" /> Find jobs
            </Link>
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                aria-label="Account menu"
                className="flex h-10 items-center gap-2 rounded-md px-2 text-sm font-medium transition-colors hover:bg-secondary data-[state=open]:bg-secondary"
              >
                <span
                  className="flex h-7 w-7 items-center justify-center rounded-md text-[11px] font-bold text-white"
                  style={{ backgroundColor: company.color }}
                >
                  {company.initials}
                </span>
                <span className="hidden xl:inline">Account</span>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-64">
              <DropdownMenuLabel>
                <span className="block">{company.name}</span>
                <span className="block text-xs font-normal text-muted-foreground">Demo employer account</span>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/employers/dashboard">
                  <Building2 className="h-4 w-4" aria-hidden="true" /> Company dashboard
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/employers/jobs">
                  <Settings className="h-4 w-4" aria-hidden="true" /> Manage jobs
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/">Switch to job seeker view</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Dialog open={open} onOpenChange={setOpen}>
            <Button
              variant="ghost"
              size="icon"
              className="h-10 w-10 lg:hidden"
              aria-label="Open employer menu"
              aria-expanded={open}
              onClick={() => setOpen(true)}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </Button>
            <SheetContent side="right" aria-describedby={undefined}>
              <div className="border-b border-border px-4 py-4">
                <DialogTitle className="text-base">Employer menu</DialogTitle>
              </div>
              <nav aria-label="Employer mobile" className="flex-1 overflow-y-auto p-2">
                {[...items, { label: "Job seeker view", href: "/" }].map((item) => (
                  <DialogClose asChild key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={pathname === item.href ? "page" : undefined}
                      className={cn(
                        "flex items-center rounded-md px-3 py-3 text-[15px] font-medium hover:bg-secondary",
                        pathname === item.href && "bg-primary/10 text-primary",
                      )}
                    >
                      {item.label}
                    </Link>
                  </DialogClose>
                ))}
              </nav>
            </SheetContent>
          </Dialog>
        </div>
      </div>
    </header>
  );
}
