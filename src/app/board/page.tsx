import Link from "next/link";
import { AppNav } from "@/components/app-nav";
import { NeedCard } from "@/components/need-card";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { ITEM_CATEGORIES, sortBoardNeeds, type ItemCategory, type ItemCondition } from "@/lib/needs";

interface BoardRow {
  id: string;
  organization_name: string;
  organization_city: string;
  item_name: string;
  category: ItemCategory;
  quantity_needed: number;
  quantity_pledged: number;
  quantity_received: number;
  deadline: string;
  min_condition: ItemCondition;
  condition_rules: string | null;
  is_demo: boolean;
}

export default async function BoardPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const params = await searchParams;
  const activeCategory = ITEM_CATEGORIES.includes(params.category as ItemCategory)
    ? (params.category as ItemCategory)
    : null;
  const query = (params.q ?? "").trim();

  let needs: BoardRow[] = [];
  let loadError: string | null = null;

  try {
    const supabase = createServerSupabaseClient();
    let req = supabase.from("needs_board").select("*");
    if (activeCategory) {
      req = req.eq("category", activeCategory);
    }
    if (query) {
      req = req.ilike("item_name", `%${query}%`);
    }
    const { data, error } = await req;
    if (error) {
      loadError = "Could not load open needs right now.";
    } else {
      needs = sortBoardNeeds((data ?? []) as BoardRow[]);
    }
  } catch {
    loadError = "Connect Supabase and run migrations to load live needs.";
  }

  return (
    <div className="min-h-screen bg-paper">
      <AppNav />
      <main className="mx-auto max-w-[1120px] px-4 py-6 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-serif text-[28px] font-bold text-ink">
              Open needs
            </h1>
            <p className="mt-1 text-[16px] text-slate">
              Approved organizations only. Counts move after receipt is confirmed.
            </p>
          </div>
          <Link
            href="/org/needs"
            className="inline-flex min-h-[44px] items-center rounded-[6px] border-[1.5px] border-wool-dark bg-paper px-4 text-[15px] font-medium text-ink hover:bg-wool"
          >
            Post a need
          </Link>
        </div>

        <form className="mt-6 flex flex-wrap items-center gap-2" method="GET">
          <label htmlFor="board-search" className="sr-only">
            Search items
          </label>
          <input
            id="board-search"
            name="q"
            defaultValue={query}
            placeholder="Search items (e.g., blankets)"
            className="min-h-[44px] w-full max-w-[320px] rounded-[6px] border-[1.5px] border-wool-dark bg-paper px-3 text-[16px] text-ink"
          />
          {activeCategory && (
            <input type="hidden" name="category" value={activeCategory} />
          )}
          <button
            type="submit"
            className="min-h-[44px] rounded-[6px] border-[1.5px] border-wool-dark bg-wool px-4 text-[15px] font-medium text-ink hover:bg-wool-dark/40"
          >
            Search
          </button>
        </form>

        <div className="mt-4 flex flex-wrap gap-2" role="navigation" aria-label="Category filters">
          <Link
            href={query ? `/board?q=${encodeURIComponent(query)}` : "/board"}
            className={`inline-flex min-h-[44px] items-center rounded-[6px] border-[1.5px] px-3 text-[14px] font-medium ${
              !activeCategory
                ? "border-ink bg-ink text-paper"
                : "border-wool-dark bg-paper text-ink hover:bg-wool"
            }`}
          >
            All
          </Link>
          {ITEM_CATEGORIES.map((cat) => (
            <Link
              key={cat}
              href={`/board?category=${cat}${query ? `&q=${encodeURIComponent(query)}` : ""}`}
              className={`inline-flex min-h-[44px] items-center rounded-[6px] border-[1.5px] px-3 text-[14px] font-medium capitalize ${
                activeCategory === cat
                  ? "border-ink bg-ink text-paper"
                  : "border-wool-dark bg-paper text-ink hover:bg-wool"
              }`}
            >
              {cat}
            </Link>
          ))}
        </div>

        {loadError && (
          <div className="mt-8 rounded-[6px] border-[1.5px] border-wool-dark bg-wool/40 p-6">
            <p className="text-[16px] text-ink">{loadError}</p>
            <Link
              href="/board"
              className="mt-3 inline-flex min-h-[44px] items-center rounded-[6px] border-[1.5px] border-ink px-4 text-[15px] font-medium text-ink"
            >
              Retry
            </Link>
          </div>
        )}

        {!loadError && needs.length === 0 && (
          <div className="mt-8 rounded-[6px] border-[1.5px] border-wool-dark bg-paper p-6">
            <p className="text-[16px] text-ink">
              No open needs right now. Check back soon or adjust your filters.
            </p>
          </div>
        )}

        {!loadError && needs.length > 0 && (
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {needs.map((need) => (
              <NeedCard
                key={need.id}
                id={need.id}
                organizationName={need.organization_name}
                organizationCity={need.organization_city}
                itemName={need.item_name}
                category={need.category}
                quantityNeeded={need.quantity_needed}
                quantityPledged={need.quantity_pledged}
                quantityReceived={need.quantity_received}
                deadline={need.deadline}
                minCondition={need.min_condition}
                conditionRules={need.condition_rules}
                isDemo={need.is_demo}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

