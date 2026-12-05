"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, Bookmark, Briefcase, LogIn, LogOut, Menu, MessageSquare, User, UserCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { seekerNav } from "@/config/site";
import { demoMessages, demoNotifications } from "@/data/people";
import { useJobs } from "@/store/jobs-store";
import { Logo } from "./logo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, SheetContent, DialogTitle } from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tip } from "@/components/ui/tooltip";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

interface IconLinkProps {
  href: string;
  label: string;
  active: boolean;
  count?: number;
  dot?: boolean;
  children: React.ReactNode;
}

function IconLink({ href, label, active, count, dot, children }: IconLinkProps) {
  return (
    <Tip label={label}>
      <Link
        href={href}
        aria-label={count ? `${label}, ${count}` : label}
        aria-current={active ? "page" : undefined}
        className={cn(
          "relative flex h-10 w-10 items-center justify-center rounded-md text-foreground/80 transition-colors hover:bg-secondary hover:text-foreground",
          active && "text-primary",
        )}
      >
        {children}
        {count ? (
          <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold leading-none text-white">
            {count > 9 ? "9+" : count}
          </span>
        ) : dot ? (
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary ring-2 ring-white" />
        ) : null}
        {active && <span className="absolute inset-x-2 -bottom-[11px] h-0.5 rounded-full bg-primary" />}
      </Link>
    </Tip>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const { savedIds, signedIn, setSignedIn, profile, hydrated } = useJobs();
  const [menuOpen, setMenuOpen] = React.useState(false);

  const savedCount = hydrated ? savedIds.length : 0;
  const unreadMessages = demoMessages.filter((m) => m.unread).length;
  const unreadNotifications = demoNotifications.filter((n) => n.unread).length;

  React.useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-white">
      <div className="mx-auto flex h-16 w-full max-w-[1400px] items-center gap-2 px-3 sm:px-5 lg:h-[68px]">
        <Logo className="mr-2 lg:mr-6" />

        <nav aria-label="Main" className="hidden h-full items-stretch gap-1 md:flex">
          {seekerNav.map((item) => {
            const active = isActive(pathname, item.href);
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

        <div className="ml-auto flex items-center gap-0.5">
          <IconLink href="/saved-jobs" label="Saved jobs" active={isActive(pathname, "/saved-jobs")} count={savedCount}>
            <Bookmark className="h-5 w-5" aria-hidden="true" />
          </IconLink>

          {signedIn && (
            <>
              <span className="hidden sm:block">
                <IconLink href="/messages" label="Messages" active={isActive(pathname, "/messages")} dot={unreadMessages > 0}>
                  <MessageSquare className="h-5 w-5" aria-hidden="true" />
                </IconLink>
              </span>

              <span className="hidden sm:block">
                <DropdownMenu>
                  <Tip label="Notifications">
                    <DropdownMenuTrigger asChild>
                      <button
                        type="button"
                        aria-label={`Notifications, ${unreadNotifications} unread`}
                        className="relative flex h-10 w-10 items-center justify-center rounded-md text-foreground/80 transition-colors hover:bg-secondary hover:text-foreground data-[state=open]:bg-secondary"
                      >
                        <Bell className="h-5 w-5" aria-hidden="true" />
                        {unreadNotifications > 0 && (
                          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary ring-2 ring-white" />
                        )}
                      </button>
                    </DropdownMenuTrigger>
                  </Tip>
                  <DropdownMenuContent align="end" className="w-80">
                    <DropdownMenuLabel>Notifications</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {demoNotifications.map((n) => (
                      <DropdownMenuItem key={n.id} asChild>
                        <Link href={n.id === "n2" ? "/messages" : "/jobs"} className="items-start">
                          <span
                            className={cn("mt-1.5 h-2 w-2 shrink-0 rounded-full", n.unread ? "bg-primary" : "bg-transparent")}
                            aria-hidden="true"
                          />
                          <span className="min-w-0">
                            <span className="block text-sm leading-5">{n.text}</span>
                            <span className="block text-xs text-muted-foreground">{n.time}</span>
                          </span>
                        </Link>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </span>
            </>
          )}

          {signedIn ? (
            <DropdownMenu>
              <Tip label="Profile">
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    aria-label="Profile menu"
                    className="flex h-10 w-10 items-center justify-center rounded-md text-foreground/80 transition-colors hover:bg-secondary hover:text-foreground data-[state=open]:bg-secondary"
                  >
                    <span
                      className={cn(
                        "flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-[11px] font-bold text-primary",
                        isActive(pathname, "/profile") && "ring-2 ring-primary",
                      )}
                    >
                      {profile.name
                        .split(" ")
                        .map((p) => p[0])
                        .join("")}
                    </span>
                  </button>
                </DropdownMenuTrigger>
              </Tip>
              <DropdownMenuContent align="end" className="w-60">
                <DropdownMenuLabel>
                  <span className="block">{profile.name}</span>
                  <span className="block text-xs font-normal text-muted-foreground">{profile.email}</span>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/profile">
                    <UserCircle className="h-4 w-4" aria-hidden="true" /> Profile
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/saved-jobs">
                    <Bookmark className="h-4 w-4" aria-hidden="true" /> Saved jobs
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/messages">
                    <MessageSquare className="h-4 w-4" aria-hidden="true" /> Messages
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onSelect={() => setSignedIn(false)}>
                  <LogOut className="h-4 w-4" aria-hidden="true" /> Sign out (demo)
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button asChild variant="outline" size="sm" className="ml-1">
              <Link href="/login">
                <LogIn className="h-4 w-4" aria-hidden="true" /> Sign in
              </Link>
            </Button>
          )}

          <span aria-hidden="true" className="mx-2 hidden h-6 w-px bg-border lg:block" />

          <Link
            href="/employers"
            className="hidden items-center gap-1.5 whitespace-nowrap rounded-md px-2 py-2 text-sm font-medium text-foreground/80 transition-colors hover:text-primary lg:flex"
          >
            <Briefcase className="h-4 w-4" aria-hidden="true" />
            Employers / Post Job
          </Link>

          <Dialog open={menuOpen} onOpenChange={setMenuOpen}>
            <Button
              variant="ghost"
              size="icon"
              className="h-10 w-10 md:hidden"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </Button>
            <SheetContent side="right" aria-describedby={undefined}>
              <div className="border-b border-border px-4 py-4">
                <DialogTitle className="text-base">Menu</DialogTitle>
              </div>
              <nav aria-label="Mobile" className="flex-1 overflow-y-auto p-2">
                {[
                  ...seekerNav,
                  { label: "Saved jobs", href: "/saved-jobs" },
                  ...(signedIn
                    ? [
                        { label: "Messages", href: "/messages" },
                        { label: "Profile", href: "/profile" },
                      ]
                    : [{ label: "Sign in", href: "/login" }]),
                  { label: "Employers / Post Job", href: "/employers" },
                  { label: "About", href: "/about" },
                  { label: "Contact", href: "/contact" },
                ].map((item) => (
                  <DialogClose asChild key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive(pathname, item.href) ? "page" : undefined}
                      className={cn(
                        "flex items-center rounded-md px-3 py-3 text-[15px] font-medium hover:bg-secondary",
                        isActive(pathname, item.href) && "bg-primary/10 text-primary",
                      )}
                    >
                      {item.label}
                      {item.label === "Saved jobs" && savedCount > 0 && (
                        <Badge variant="primary" className="ml-auto">
                          {savedCount}
                        </Badge>
                      )}
                    </Link>
                  </DialogClose>
                ))}
              </nav>
              {signedIn && (
                <div className="border-t border-border p-3">
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => {
                      setSignedIn(false);
                      setMenuOpen(false);
                    }}
                  >
                    <User className="h-4 w-4" aria-hidden="true" /> Sign out (demo)
                  </Button>
                </div>
              )}
            </SheetContent>
          </Dialog>
        </div>
      </div>
    </header>
  );
}
