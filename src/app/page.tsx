import Link from "next/link";
import { SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import { ArrowRight } from "lucide-react";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-[1120px] flex-col px-4 py-6 sm:px-6">
      <header className="flex items-center justify-between border-b-[1.5px] border-wool-dark pb-4">
        <Link href="/" className="font-serif text-[22px] font-bold text-ink">
          SmartSurplus
        </Link>
        <nav className="flex items-center gap-3">
          <SignedOut>
            <Link
              href="/sign-in"
              className="inline-flex min-h-[44px] items-center rounded-[6px] border-[1.5px] border-wool-dark bg-paper px-4 text-[16px] font-medium text-ink hover:bg-wool"
            >
              Sign in
            </Link>
          </SignedOut>
          <SignedIn>
            <UserButton />
          </SignedIn>
        </nav>
      </header>

      <section className="py-12">
        <span className="inline-block rounded-[2px] border-[1.5px] border-wool-dark px-2 py-1 text-[14px] font-medium text-slate">
          Community needs board
        </span>
        <h1 className="mt-4 max-w-[680px] font-serif text-[36px] font-bold text-ink">
          Give what organizations actually need.
        </h1>
        <p className="mt-4 max-w-[600px] text-[16px] text-slate">
          Organizations list specific items, quantities, and deadlines. Donors
          pledge directly against open needs, and counts update only after the
          organization confirms receipt.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/board"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[6px] bg-kiln px-5 py-2.5 text-[16px] font-semibold text-white hover:opacity-95"
          >
            Browse open needs
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </Link>
          <Link
            href="/api/health"
            className="inline-flex min-h-[44px] items-center rounded-[6px] border-[1.5px] border-wool-dark bg-paper px-5 py-2.5 text-[16px] font-medium text-ink hover:bg-wool"
          >
            System status
          </Link>
        </div>
      </section>

      <section className="mt-auto border-t-[1.5px] border-wool-dark pt-6 text-[14px] text-slate">
        <p>
          Sample data notice: demo accounts and initial listings are labeled as
          sample data. Organizations carry a{" "}
          <span className="rounded-[2px] border border-wool-dark px-1.5 py-0.5 font-medium text-ink">
            Not verified
          </span>{" "}
          label.
        </p>
      </section>
    </main>
  );
}

