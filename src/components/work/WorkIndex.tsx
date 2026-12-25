'use client';

import { useEffect, useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import ProjectTile from '@/components/case-study/ProjectTile';
import type { ProjectCard } from '@/content/projects';
import { INDUSTRIES } from '@/content/schema';
import { CONTAINER, INPUT_BASE, LABEL, PILL, PILL_IDLE, PILL_ON } from '@/components/ui/styles';

// The /work listing: the businesses we've built for, filterable by industry
// and searchable. The server renders every card, so the page is complete
// without JavaScript; filtering then happens in the browser. Filters live in
// the URL (?industry=events,printing&q=store), so a filtered view can be shared.

// URL-safe value for an industry: "Sports & Media" → "sports-media".
const toParam = (label: string) =>
  label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

function readUrl(): { industry: string[]; query: string } {
  const params = new URLSearchParams(window.location.search);
  return { industry: (params.get('industry') ?? '').split(',').filter(Boolean), query: params.get('q') ?? '' };
}

function writeUrl(industry: string[], query: string) {
  const params = new URLSearchParams();
  if (industry.length) params.set('industry', industry.join(','));
  if (query.trim()) params.set('q', query.trim());
  const search = params.toString();
  window.history.replaceState(window.history.state, '', search ? `?${search}` : window.location.pathname);
}

// Rows of two, then three, then two again. Where the last row would come up short, its tiles share the width instead, so
// no filter leaves a hole.
function tileSpan(i: number, total: number) {
  const place = i % 5;
  const rowStart = place < 2 ? i - place : i - (place - 2);
  const inRow = Math.min(place < 2 ? 2 : 3, total - rowStart);
  const span = inRow === 1 ? 'lg:col-span-6' : inRow === 2 ? 'lg:col-span-3' : 'lg:col-span-2';
  // Two to a row on a tablet: an odd last tile takes the whole row.
  return `${span} ${i === total - 1 && total % 2 === 1 ? 'md:max-lg:col-span-2' : ''}`;
}

export default function WorkIndex({ cards }: { cards: ProjectCard[] }) {
  const [industry, setIndustry] = useState<string[]>([]);
  const [query, setQuery] = useState('');

  // Read the filters from the URL once, after the server-rendered list is on screen.
  useEffect(() => {
    const fromUrl = readUrl();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the URL is only readable in the browser
    setIndustry(fromUrl.industry);
    setQuery(fromUrl.query);
  }, []);

  // Only offer industries some card actually has, in the vocabulary's order.
  const options = useMemo(
    () =>
      INDUSTRIES.filter((value) => cards.some((card) => card.industry.includes(value))).map((value) => ({
        value: toParam(value),
        label: value,
      })),
    [cards],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cards.filter((card) => {
      if (industry.length && !card.industry.some((value) => industry.includes(toParam(value)))) return false;
      if (!q) return true;
      const haystack = [card.title, card.client ?? '', card.subtitle, card.summary, card.category, ...card.tags, ...card.industry]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [cards, industry, query]);

  const toggle = (value: string) => {
    const next = industry.includes(value) ? industry.filter((v) => v !== value) : [...industry, value];
    setIndustry(next);
    writeUrl(next, query);
  };

  const active = industry.length + (query.trim() ? 1 : 0);

  return (
    <section aria-label="Client work" className="pt-8 md:pt-12">
      <div className={CONTAINER}>
        <div className="mb-8 flex flex-col gap-6 px-3 md:mb-10 lg:flex-row lg:items-end lg:justify-between lg:gap-12 lg:px-0">
          <fieldset className="min-w-0">
            <legend className={`${LABEL} mb-3`}>Filter by Industry</legend>
            <div className="flex flex-wrap gap-2">
              {options.map((option) => {
                const pressed = industry.includes(option.value);
                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={pressed}
                    onClick={() => toggle(option.value)}
                    className={`${PILL} ${pressed ? PILL_ON : PILL_IDLE}`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </fieldset>
          <div className="flex w-full shrink-0 flex-col gap-3 lg:w-80">
            <div className="relative">
              <label htmlFor="work-search" className="sr-only">
                Search client work
              </label>
              <Search className="pointer-events-none absolute top-1/2 left-4 h-[18px] w-[18px] -translate-y-1/2 text-fg-3" aria-hidden="true" />
              <input
                id="work-search"
                type="search"
                placeholder="Search client work"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  writeUrl(industry, e.target.value);
                }}
                className={`${INPUT_BASE} rounded-full border-transparent bg-surface pl-11 shadow-card`}
              />
            </div>
            <div className="flex min-h-9 items-center justify-between gap-4">
              <p aria-live="polite" className="text-[15px] text-fg-3">
                Showing {filtered.length} of {cards.length} projects
              </p>
              {active > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setIndustry([]);
                    setQuery('');
                    writeUrl([], '');
                  }}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-full px-2 text-[15px] font-medium text-fg-2 hover:text-foreground"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                  Clear Filters
                </button>
              )}
            </div>
          </div>
        </div>

        {filtered.length > 0 ? (
          <ul className="grid gap-3 sm:gap-5 md:grid-cols-2 lg:grid-cols-6">
            {filtered.map((card, i) => (
              <li key={card.slug} className={tileSpan(i, filtered.length)}>
                <ProjectTile project={card} headingLevel="h2" eager={i === 0 && active === 0} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="py-24 text-center text-[17px] text-fg-3">Nothing matches these filters.</p>
        )}
      </div>
    </section>
  );
}
