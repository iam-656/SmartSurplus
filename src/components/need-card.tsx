import Link from "next/link";
import { computeNeedLedger, formatDeadlineLabel, type ItemCategory, type ItemCondition } from "@/lib/needs";

export interface NeedCardProps {
  id: string;
  organizationName: string;
  organizationCity?: string;
  itemName: string;
  category: ItemCategory;
  quantityNeeded: number;
  quantityPledged: number;
  quantityReceived: number;
  deadline: string;
  minCondition: ItemCondition;
  conditionRules?: string | null;
  isDemo?: boolean;
}

export function NeedCard(props: NeedCardProps) {
  const ledger = computeNeedLedger({
    quantity_needed: props.quantityNeeded,
    quantity_pledged: props.quantityPledged,
    quantity_received: props.quantityReceived,
    deadline: props.deadline,
  });

  const conditionText = props.conditionRules?.trim()
    ? props.conditionRules.trim()
    : `Minimum condition: ${props.minCondition}`;

  return (
    <article className="flex flex-col justify-between rounded-[6px] border-[1.5px] border-wool-dark bg-paper p-4">
      <div>
        <div className="flex flex-wrap items-center gap-2 text-[14px] text-slate">
          <span className="font-medium text-ink">{props.organizationName}</span>
          <span className="rounded-[2px] border border-wool-dark px-1.5 py-0.5 text-[12px] font-medium text-slate">
            Not verified
          </span>
          {props.isDemo && (
            <span className="rounded-[2px] border border-wool-dark bg-wool px-1.5 py-0.5 text-[12px] font-medium text-ink">
              Demo data
            </span>
          )}
          {ledger.isFullyPledged && (
            <span className="rounded-[2px] border border-pine px-1.5 py-0.5 text-[12px] font-medium text-pine">
              Fully pledged
            </span>
          )}
        </div>

        <h2 className="mt-2 font-serif text-[22px] font-semibold text-ink">
          <Link href={`/needs/${props.id}`} className="hover:underline">
            {props.itemName}
          </Link>
        </h2>

        <div className="mt-3 text-[14px] text-ink tabular-nums">
          <p>
            Received <span className="font-semibold text-pine">{ledger.received}</span>
            {" · "}
            Promised <span className="font-semibold text-ink">{ledger.promised}</span>
            {" · "}
            Still needed <span className="font-semibold">{ledger.remaining}</span>
          </p>
          <p className="text-slate">of {ledger.total}</p>
        </div>

        <div
          className="mt-2 flex h-3 w-full overflow-hidden rounded-[2px] border border-wool-dark bg-paper"
          role="img"
          aria-label={`Progress: ${ledger.received} received, ${ledger.promised} promised, ${ledger.remaining} still needed of ${ledger.total}`}
        >
          {ledger.receivedPct > 0 && (
            <div
              className="h-full bg-pine"
              style={{ width: `${ledger.receivedPct}%` }}
            />
          )}
          {ledger.promisedPct > 0 && (
            <div
              className="progress-hatch h-full"
              style={{ width: `${ledger.promisedPct}%` }}
            />
          )}
          {ledger.remainingPct > 0 && (
            <div
              className="h-full bg-wool/40"
              style={{ width: `${ledger.remainingPct}%` }}
            />
          )}
        </div>

        <p className="mt-3 text-[14px] text-slate">
          {formatDeadlineLabel(props.deadline)}
          {props.organizationCity ? ` · ${props.organizationCity}` : ""}
        </p>
        <p className="mt-1 truncate text-[14px] text-ink">{conditionText}</p>
      </div>

      <div className="mt-4">
        {ledger.isFullyPledged ? (
          <button
            type="button"
            disabled
            className="inline-flex min-h-[44px] w-full cursor-not-allowed items-center justify-center rounded-[6px] border-[1.5px] border-wool-dark bg-wool px-4 text-[16px] font-medium text-slate"
          >
            Fully pledged
          </button>
        ) : (
          <Link
            href={`/needs/${props.id}`}
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[6px] bg-kiln px-4 text-[16px] font-semibold text-white hover:opacity-95"
          >
            Pledge items
          </Link>
        )}
      </div>
    </article>
  );
}

