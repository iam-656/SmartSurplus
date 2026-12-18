import Link from "next/link";
import { AppNav } from "@/components/app-nav";

export default function OrgProfilePage() {
  return (
    <div className="min-h-screen bg-paper">
      <AppNav />
      <main className="mx-auto max-w-[760px] px-4 py-6 sm:px-6">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="font-serif text-[28px] font-bold text-ink">
            Organization profile
          </h1>
          <span className="rounded-[2px] border border-wool-dark px-1.5 py-0.5 text-[12px] font-medium text-slate">
            Not verified
          </span>
        </div>
        <p className="mt-2 text-[16px] text-slate">
          New organizations start with status <strong>pending</strong> and remain hidden from donors until approved by an admin.
        </p>

        <div className="mt-6 rounded-[6px] border-[1.5px] border-wool-dark bg-paper p-6">
          <p className="text-[15px] text-ink">
            Profile form connects to <code>organizations</code> and <code>organization_contacts</code> via RLS.
            All validation rules are enforced by <code>createOrgSchema</code> in <code>src/lib/organizations.ts</code>.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/org/needs"
              className="inline-flex min-h-[44px] items-center rounded-[6px] bg-kiln px-4 text-[15px] font-semibold text-white hover:opacity-95"
            >
              Manage needs
            </Link>
            <Link
              href="/board"
              className="inline-flex min-h-[44px] items-center rounded-[6px] border-[1.5px] border-wool-dark px-4 text-[15px] font-medium text-ink hover:bg-wool"
            >
              View public board
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

