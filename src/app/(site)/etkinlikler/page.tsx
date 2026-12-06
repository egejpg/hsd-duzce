import type { Metadata } from "next";
import { EventTabs } from "@/components/site/EventTabs";
import { PageHeader } from "@/components/ui/SectionHeading";
import { getEventBuckets } from "@/lib/data/public";

export const metadata: Metadata = {
  title: "Etkinlikler",
  description: "HSD Düzce atölyeleri, söyleşileri ve buluşmaları.",
};

export default async function EventsPage() {
  const { upcoming, past } = await getEventBuckets();
  return (
    <>
      <PageHeader
        eyebrow="Etkinlikler"
        title="Öğren, tanış, üret."
        description="Atölyelerden kariyer söyleşilerine, topluluğumuzun tüm etkinlikleri burada. Yaklaşan etkinliklere kaydol, geçmiş etkinliklere göz at."
      />
      <section className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <EventTabs upcoming={upcoming} past={past} />
      </section>
    </>
  );
}
