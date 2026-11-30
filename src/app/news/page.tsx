import type { Metadata } from "next";
import { calendar } from "@/content/site";
import { PageHero } from "@/components/pages/PageHero";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { EconomicCalendar } from "@/components/ui/EconomicCalendar";
import { fetchCalendar } from "@/lib/calendar";

export const metadata: Metadata = {
  title: "Market News & Economic Calendar | Elite fx Capital",
  description: calendar.page.lead,
};

/**
 * The economic calendar on a page of its own (client instruction, 30 November
 * 2026), linked as "News" in the header. Same feed and component as the home
 * section (`CalendarSection.tsx`); the feed is cached for an hour, so both
 * share one fetch — see `lib/calendar.ts`.
 */
export default async function NewsPage() {
  const events = await fetchCalendar();

  return (
    <main>
      <PageHero label={calendar.page.label} title={calendar.page.title} lead={calendar.page.lead} />

      <Section surface="white" className="pb-[var(--section-y)]">
        <div className="shell">
          <Reveal>
            <EconomicCalendar events={events} />
          </Reveal>
          <p className="mt-6 text-center text-[13px] text-navy-700/65">{calendar.page.note}</p>
        </div>
      </Section>
    </main>
  );
}
