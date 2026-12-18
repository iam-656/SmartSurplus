import { AppNav } from "@/components/app-nav";

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-paper">
      <AppNav />
      <main className="mx-auto max-w-[960px] px-4 py-6 sm:px-6">
        <h1 className="font-serif text-[28px] font-bold text-ink">
          Admin approvals and reports
        </h1>
        <p className="mt-1 text-[16px] text-slate">
          Review pending organizations (<code>B-07</code>, <code>B-08</code>) and open abuse reports (<code>B-09</code>).
        </p>

        <section className="mt-6 rounded-[6px] border-[1.5px] border-wool-dark bg-paper p-6">
          <h2 className="font-serif text-[20px] font-semibold text-ink">
            Pending organizations
          </h2>
          <p className="mt-2 text-[15px] text-slate">
            No pending organizations in the queue.
          </p>
        </section>

        <section className="mt-4 rounded-[6px] border-[1.5px] border-wool-dark bg-paper p-6">
          <h2 className="font-serif text-[20px] font-semibold text-ink">
            Open reports
          </h2>
          <p className="mt-2 text-[15px] text-slate">
            No open reports.
          </p>
        </section>
      </main>
    </div>
  );
}

