"use client";

import { useEffect, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Search } from "lucide-react";
import type { ProductGroup, ProductItem } from "@/lib/data";

interface ProductCatalogFilterProps {
  products: ProductItem[];
  initialCategory?: string;
}

const GROUP_TABS: { id: "all" | ProductGroup; label: string }[] = [
  { id: "all", label: "All Products" },
  { id: "edible-mineral", label: "Edible & Mineral Salts" },
  { id: "lamps-decor", label: "Salt Lamps & Décor" },
  { id: "wellness-spa", label: "Bath & Spa" },
  { id: "livestock-oem", label: "Livestock" },
];

const CATEGORY_ALIASES: Record<string, string> = {
  "rock-salt": "rock-salt",
  "light-pink-salt": "light-pink-salt",
  "white-crystal-granules": "white-crystal-granules",
  "dark-pink-granules": "dark-pink-granules",
  "dark-pink-fine": "dark-pink-fine",
  "black-salt-fine": "black-salt-fine",
  "table-salt": "table-salt",
  "natural-table-salt-grind": "natural-table-salt-grind",
  "black-salt": "black-salt",
  "cooking-slabs": "cooking-slabs",
  "salt-slab": "salt-slab",
  "natural-salt-tile": "natural-salt-tile",
  "christmas-tree-lamp": "christmas-tree-lamp",
  "mushroom-lamp": "mushroom-lamp",
  "animal-lamps": "mushroom-lamp",
  "lamp-bowl": "lamp-bowl",
  "candle-holders": "candle-holders",
  "salt-oil-burners": "salt-oil-burners",
  "salt-t-light": "salt-t-light",
  "bath-salt": "bath-salt",
  "salt-massage": "salt-massage",
  "salt-ball": "salt-ball",
  "salt-crystal-bean-egg": "salt-crystal-bean-egg",
  "animal-licks": "animal-licks",
  "black-salt-25-mesh": "black-salt-25-mesh",
  "dark-pink-25-30-mesh": "dark-pink-25-30-mesh",
};

export function ProductCatalogFilter({
  products,
  initialCategory = "all",
}: ProductCatalogFilterProps) {
  const normalizedInitial =
    initialCategory === "all"
      ? "all"
      : CATEGORY_ALIASES[initialCategory] ?? "all";

  const [query, setQuery] = useState("");
  const [selectedGroup, setSelectedGroup] = useState<"all" | ProductGroup>("all");
  const [selectedCategory, setSelectedCategory] = useState(normalizedInitial);

  useEffect(() => {
    const next =
      initialCategory === "all"
        ? "all"
        : CATEGORY_ALIASES[initialCategory] ?? "all";
    setSelectedCategory(next);
    setSelectedGroup("all");
  }, [initialCategory]);

  const filtered = products.filter((product) => {
    const matchesGroup =
      selectedGroup === "all" || product.group === selectedGroup;
    const matchesCategory =
      selectedCategory === "all" || product.categoryKey === selectedCategory;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      q === "" ||
      product.title.toLowerCase().includes(q) ||
      product.fullDescription.toLowerCase().includes(q) ||
      product.grades.some((g) => g.toLowerCase().includes(q)) ||
      product.applications.some((app) => app.toLowerCase().includes(q));
    return matchesGroup && matchesCategory && matchesQuery;
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const submitEvent = event.nativeEvent as SubmitEvent & {
      agentInvoked?: boolean;
      respondWith?: (promise: Promise<string>) => void;
    };

    if (submitEvent.agentInvoked && submitEvent.respondWith) {
      submitEvent.respondWith(
        Promise.resolve(
          JSON.stringify({
            count: filtered.length,
            products: filtered.map((p) => ({
              slug: p.slug,
              title: p.title,
              group: p.groupLabel,
              grades: p.grades,
            })),
          })
        )
      );
    }
  };

  const resetAll = () => {
    setQuery("");
    setSelectedGroup("all");
    setSelectedCategory("all");
  };

  return (
    <div>
      {/* Group Filter Tabs */}
      <div
        className="mb-6 flex flex-wrap gap-2 border-b border-neutral-200 pb-4"
        role="tablist"
        aria-label="Product category groups"
      >
        {GROUP_TABS.map((tab) => {
          const isActive = selectedGroup === tab.id && selectedCategory === "all";
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setSelectedGroup(tab.id);
                setSelectedCategory("all");
              }}
              className={`px-4 py-2 text-xs font-bold tracking-wider uppercase transition-colors sm:text-sm ${
                isActive
                  ? "bg-[#EF5B3F] text-white"
                  : "border border-neutral-200 bg-[#EDEDED] text-[#2B2B2B] hover:border-[#EF5B3F] hover:text-[#EF5B3F]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* WebMCP Search & Specific Line Filter */}
      <search className="mb-8 border border-neutral-200 bg-[#EDEDED]/60 p-5 sm:p-6">
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-end"
          {...({
            toolname: "filter-salt-catalog",
            tooldescription:
              "Filter Natural Salt export product lines by keyword or product category",
            toolautosubmit: "",
          } as Record<string, string>)}
        >
          <div className="sm:col-span-6">
            <label
              htmlFor="catalog-search"
              className="mb-1.5 block text-xs font-bold tracking-wider text-[#2B2B2B] uppercase"
            >
              Search products, grades, or applications
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-neutral-400"
                aria-hidden="true"
              />
              <input
                id="catalog-search"
                name="query"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g., 30 mesh, cooking slab, mushroom lamp, livestock"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                className="w-full border border-neutral-300 bg-white py-2.5 pr-4 pl-10 text-sm text-[#2B2B2B]"
              />
            </div>
          </div>

          <div className="sm:col-span-4">
            <label
              htmlFor="catalog-category"
              className="mb-1.5 block text-xs font-bold tracking-wider text-[#2B2B2B] uppercase"
            >
              Product line
            </label>
            <select
              id="catalog-category"
              name="productLine"
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                setSelectedGroup("all");
              }}
              className="w-full border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#2B2B2B]"
            >
              <option value="all">All Product Lines</option>
              {products.map((product) => (
                <option key={product.slug} value={product.categoryKey}>
                  {product.title}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <button
              type="button"
              onClick={resetAll}
              className="w-full border border-neutral-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#2B2B2B] transition-colors hover:border-[#2B2B2B] hover:bg-neutral-100"
            >
              Reset
            </button>
          </div>
        </form>
      </search>

      <div className="mb-6 flex items-center justify-between">
        <p className="text-sm font-medium text-[#777777]" aria-live="polite">
          Showing <span className="font-bold text-[#2B2B2B]">{filtered.length}</span> of{" "}
          {products.length} export product lines
        </p>
      </div>

      {filtered.length === 0 ? (
        <div className="border border-dashed border-neutral-300 bg-[#EDEDED] p-12 text-center">
          <p className="font-serif text-xl font-bold text-[#2B2B2B]">
            No product lines match your current search.
          </p>
          <p className="mt-2 text-sm text-[#777777]">
            Try clearing your search keyword or viewing all Himalayan salt lines.
          </p>
          <button
            type="button"
            onClick={resetAll}
            className="mt-5 bg-[#EF5B3F] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#B5653A]"
          >
            Show All Products
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <article
              key={product.slug}
              id={product.slug}
              className="group flex scroll-mt-24 flex-col border border-neutral-200 bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#141414]">
                <Image
                  src={product.image}
                  alt={product.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute top-3 left-3 bg-[#141414]/90 px-2.5 py-1 text-[11px] font-bold tracking-wider text-white uppercase">
                  {product.groupLabel}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <Link href={`/products/${product.slug}`} className="group-hover:text-[#EF5B3F]">
                  <h2 className="font-serif text-xl font-bold text-[#2B2B2B] transition-colors group-hover:text-[#EF5B3F]">
                    {product.title}
                  </h2>
                </Link>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#777777]">
                  {product.fullDescription}
                </p>

                <div className="mt-5 space-y-3 border-t border-neutral-200 pt-4">
                  <div>
                    <h3 className="text-[11px] font-bold tracking-wider text-[#B5653A] uppercase">
                      Available Grades &amp; Sizes
                    </h3>
                    <ul className="mt-1.5 space-y-1 text-xs text-[#2B2B2B]">
                      {product.grades.map((grade) => (
                        <li key={grade} className="flex items-center gap-2">
                          <Check
                            className="h-3.5 w-3.5 shrink-0 text-[#EF5B3F]"
                            aria-hidden="true"
                          />
                          <span>{grade}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {product.packagingOptions.length > 0 && (
                    <div>
                      <h3 className="text-[11px] font-bold tracking-wider text-[#B5653A] uppercase">
                        Export Packaging
                      </h3>
                      <p className="mt-1 text-xs text-[#777777]">
                        {product.packagingOptions.join(" • ")}
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-6 flex flex-col gap-2">
                  <Link
                    href={`/products/${product.slug}`}
                    className="inline-flex w-full items-center justify-center gap-2 border border-[#2B2B2B] bg-white px-5 py-2.5 text-sm font-semibold text-[#2B2B2B] transition-colors hover:bg-[#2B2B2B] hover:text-white"
                  >
                    <span>View Product Details</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Link>
                  <Link
                    href={`/contact?product=${encodeURIComponent(product.title)}#inquiry`}
                    className="inline-flex w-full items-center justify-center gap-2 bg-[#EF5B3F] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#B5653A]"
                  >
                    <span>Request Export Quote</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
