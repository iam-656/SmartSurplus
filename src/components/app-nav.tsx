import Link from "next/link";
import { SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import { ClipboardList, ShieldCheck, Building2, LayoutGrid } from "lucide-react";

const navItems = [
  { href: "/board", label: "Donate", icon: LayoutGrid },
  { href: "/org/needs", label: "Needs", icon: ClipboardList },
  { href: "/org/profile", label: "Org profile", icon: Building2 },
  { href: "/admin", label: "Admin", icon: ShieldCheck },
];

export function AppNav() {
  return (
    <header className="border-b-[1.5px] border-wool-dark bg-paper">
      <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/board" className="font-serif text-[22px] font-bold text-ink">
          SmartSurplus
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-2 md:flex"
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[6px] px-3 text-[15px] font-medium text-ink hover:bg-wool"
              >
                <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <SignedOut>
            <Link
              href="/sign-in"
              className="inline-flex min-h-[44px] items-center rounded-[6px] border-[1.5px] border-wool-dark bg-paper px-4 text-[15px] font-medium text-ink hover:bg-wool"
            >
              Sign in
            </Link>
          </SignedOut>
          <SignedIn>
            <UserButton />
          </SignedIn>
        </div>
      </div>

      <nav
        aria-label="Mobile navigation"
        className="flex items-center justify-around border-t-[1.5px] border-wool-dark bg-paper md:hidden"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex min-h-[44px] flex-1 flex-col items-center justify-center gap-0.5 py-1.5 text-[12px] font-medium text-ink hover:bg-wool"
            >
              <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </header>
  );
}

