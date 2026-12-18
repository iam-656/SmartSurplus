import Link from "next/link";
import { AppNav } from "@/components/app-nav";

export default function OrgNeedsPage() {
  return (
    <div className="min-h-screen bg-paper">
      <AppNav />
      <main className="mx-auto max-w-[960px] px-4 py-6 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-serif text-[28px] font-bold text-ink">
              Organization needs
            </h1>
            <p className="mt-1 text-[16px] text-slate">
              Create, edit, or close specific needs using <code>create_need</code>, <code>update_need</code>, and <code>close_need</code>.
            </p>
          </div>
          <Link
            href="/board"
            className="inline-flex min-h-[44px] items-center rounded-[6px] border-[1.5px] border-wool-dark bg-paper px-4 text-[15px] font-medium text-ink hover:bg-wool"
          >
            View donate board
          </Link>
        </div>

        <div className="mt-6 rounded-[6px] border-[1.5px] border-wool-dark bg-paper p-6">
          <p className="text-[16px] text-ink">
            No needs posted yet. Only approved organizations can publish open needs (<code>B-10</code>).
          </p>
        </div>
      </main>
    </div>
  );
}

