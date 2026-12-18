"use client";
import { useState } from "react";
import Link from "next/link";
import { workItems, workFilters, type WorkCategory } from "@/lib/portfolio";
import { WorkCard } from "@/components/work-card";
export function WorkGrid() {
  const [active, setActive] = useState<WorkCategory | "All">("All");
  const items =
    active === "All"
      ? workItems
      : workItems.filter((w) => w.category === active);
  // Show every delivered gift in the same portfolio grid, linking to its parent project.
  const giftTitles: Record<string, string> = {
    "/work/maxline-gifts-bag.webp": "Branded Carry Bag",
    "/work/maxline-gifts-usb.webp": "Branded USB Drive",
    "/work/maxline-gifts-desk-accessory.webp": "Branded Desk Accessory",
    "/work/maxline-gifts-notebook.webp": "Branded Spiral Notebook",
    "/work/maxline-gifts-mug.webp": "Branded Mug",
  };
  // Lead the unfiltered portfolio with a mix of clients and types of work.
  const featured = [
    "black-bullet-branded-apparel",
    "maxline-corporate-gifts",
    "shadow-curtains-business-cards",
    "ls-nation-oversized-tshirt",
  ];
  const rank = (slug: string) => {
    const index = featured.indexOf(slug);
    return index < 0 ? featured.length : index;
  };
  const orderedItems =
    active === "All"
      ? [...items].sort((a, b) => rank(a.slug) - rank(b.slug))
      : items;
  const expandedCards = orderedItems.flatMap((item) =>
    item.slug === "maxline-corporate-gifts"
      ? item.gallery.map((img) => ({
          ...item,
          title: giftTitles[img.src] ?? item.title,
          image: img.src,
          imageAlt: img.alt,
        }))
      : [item],
  );
  // Keep one gift near the top; the other gift cards stay in the same grid.
  const cards =
    active === "All"
      ? [
          ...expandedCards.filter(
            (item) =>
              item.slug !== "maxline-corporate-gifts" ||
              item.image === "/work/maxline-gifts-bag.webp",
          ),
          ...expandedCards.filter(
            (item) =>
              item.slug === "maxline-corporate-gifts" &&
              item.image !== "/work/maxline-gifts-bag.webp",
          ),
        ]
      : expandedCards;
  return (
    <>
      <div
        className="work-filters"
        role="group"
        aria-label="Filter completed work"
      >
        {workFilters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={active === f}
            onClick={() => setActive(f)}
          >
            {f}
          </button>
        ))}
      </div>
      <p className="results-count" role="status">
        {items.length} {items.length === 1 ? "project" : "projects"}
        {active !== "All" ? ` in ${active}` : " selected"}
        {cards.length > items.length ? ` · ${cards.length} items on display` : ""}
      </p>
      {items.length ? (
        <div className="work-pair">
          {cards.map((item) => (
            <WorkCard key={`${item.slug}:${item.image}`} item={item} />
          ))}
        </div>
      ) : (
        <div className="empty-work">
          <h2>More work to share, in time.</h2>
          <p>
            We haven’t published a project in this category yet. Tell us what
            you have in mind and we can discuss relevant options.
          </p>
          <Link
            href={`/quote?service=${encodeURIComponent(active)}`}
            className="button button-black"
          >
            Discuss Your Project
          </Link>
        </div>
      )}
    </>
  );
}
