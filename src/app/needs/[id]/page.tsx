import Link from "next/link";
import { notFound } from "next/navigation";
import { auth } from "@clerk/nextjs/server";
import { AppNav } from "@/components/app-nav";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { computeNeedLedger, formatDeadlineLabel } from "@/lib/needs";

export default async function NeedDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { userId, getToken } = await auth();
  const token = userId ? await getToken({ template: "supabase" }).catch(() => null) : null;
  const supabase = createServerSupabaseClient(token);

  const { data: need, error } = await supabase
    .from("needs_board")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error || !need) {
    notFound();
  }

  let dropoffDetails: string | null = null;
  if (userId) {
    const { data: dropoff } = await supabase
      .from("need_dropoff")
      .select("details")
      .eq("need_id", id)
      .maybeSingle();
    dropoffDetails = dropoff?.details ?? null;
  }

  const ledger = computeNeedLedger({
    quantity_needed: need.quantity_needed,
    quantity_pledged: need.quantity_pledged,
    quantity_received: need.quantity_received,
    deadline: need.deadline,
  });

  return (
    <div className="min-h-screen bg-paper">
      <AppNav />
      <main className="mx-auto max-w-[760px] px-4 py-6 sm:px-6">
        <Link href="/board" className="text-[14px] font-medium text-kiln hover:underline">
          Back to board
        </Link>

        <article className="mt-4 rounded-[6px] border-[1.5px] border-wool-dark bg-paper p-6">
          <div className="flex flex-wrap items-center gap-2 text-[14px]">
            <span className="font-medium text-ink">{need.organization_name}</span>
            <span className="rounded-[2px] border border-wool-dark px-1.5 py-0.5 text-[12px] font-medium text-slate">
              Not verified
            </span>
            {ledger.isExpired && (
              <span className="rounded-[2px] border border-wool-dark bg-wool px-1.5 py-0.5 text-[12px] font-medium text-ink">
                Expired
              </span>
            )}
            {ledger.isFullyPledged && (
              <span className="rounded-[2px] border border-pine px-1.5 py-0.5 text-[12px] font-medium text-pine">
                Fully pledged
              </span>
            )}
          </div>

          <h1 className="mt-2 font-serif text-[32px] font-bold text-ink">
            {need.item_name}
          </h1>

          <div className="mt-4 text-[16px] text-ink tabular-nums">
            <p>
              Received <span className="font-semibold text-pine">{ledger.received}</span>
              {" · "}
              Promised <span className="font-semibold">{ledger.promised}</span>
              {" · "}
              Still needed <span className="font-semibold">{ledger.remaining}</span>
            </p>
            <p className="text-[14px] text-slate">of {ledger.total}</p>
          </div>

          <div
            className="mt-2 flex h-3.5 w-full overflow-hidden rounded-[2px] border border-wool-dark bg-paper"
            role="img"
            aria-label={`Progress: ${ledger.received} received, ${ledger.promised} promised, ${ledger.remaining} still needed of ${ledger.total}`}
          >
            {ledger.receivedPct > 0 && (
              <div className="h-full bg-pine" style={{ width: `${ledger.receivedPct}%` }} />
            )}
            {ledger.promisedPct > 0 && (
              <div className="progress-hatch h-full" style={{ width: `${ledger.promisedPct}%` }} />
            )}
            {ledger.remainingPct > 0 && (
              <div className="h-full bg-wool/40" style={{ width: `${ledger.remainingPct}%` }} />
            )}
          </div>

          <dl className="mt-6 grid grid-cols-1 gap-4 border-t-[1.5px] border-wool-dark pt-4 text-[15px] sm:grid-cols-2">
            <div>
              <dt className="text-slate">Category</dt>
              <dd className="font-medium capitalize text-ink">{need.category}</dd>
            </div>
            <div>
              <dt className="text-slate">Deadline</dt>
              <dd className="font-medium text-ink">{formatDeadlineLabel(need.deadline)}</dd>
            </div>
            <div>
              <dt className="text-slate">Minimum condition</dt>
              <dd className="font-medium capitalize text-ink">{need.min_condition}</dd>
            </div>
            <div>
              <dt className="text-slate">City</dt>
              <dd className="font-medium text-ink">{need.organization_city || "Not specified"}</dd>
            </div>
          </dl>

          {need.condition_rules && (
            <div className="mt-4 border-t-[1.5px] border-wool-dark pt-4">
              <h2 className="font-serif text-[18px] font-semibold text-ink">Condition rules</h2>
              <p className="mt-1 text-[15px] text-ink">{need.condition_rules}</p>
            </div>
          )}

          <div className="mt-4 border-t-[1.5px] border-wool-dark pt-4">
            <h2 className="font-serif text-[18px] font-semibold text-ink">Drop-off details</h2>
            {userId ? (
              <p className="mt-1 text-[15px] text-ink">
                {dropoffDetails ?? "Drop-off details will be shared in pledge chat."}
              </p>
            ) : (
              <p className="mt-1 text-[15px] text-slate">
                Sign in to view drop-off details and pledge items.
              </p>
            )}
          </div>

          <div className="mt-6">
            {ledger.isExpired || ledger.isFullyPledged ? (
              <button
                type="button"
                disabled
                className="inline-flex min-h-[44px] w-full cursor-not-allowed items-center justify-center rounded-[6px] border-[1.5px] border-wool-dark bg-wool px-4 text-[16px] font-medium text-slate"
              >
                {ledger.isExpired ? "Expired" : "Fully pledged"}
              </button>
            ) : (
              <Link
                href={userId ? `/needs/${id}?pledge=1` : "/sign-in"}
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[6px] bg-kiln px-4 text-[16px] font-semibold text-white hover:opacity-95"
              >
                {userId ? "Pledge items (coming in Slice S2)" : "Sign in to pledge items"}
              </Link>
            )}
          </div>
        </article>
      </main>
    </div>
  );
}

