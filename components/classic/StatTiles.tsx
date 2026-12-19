import { event, hero } from "@/lib/content";

export default function StatTiles() {
  const tiles = [
    { label: hero.statLabels.location, value: event.city },
    { label: hero.statLabels.workshopDate, value: hero.workshopDate },
  ];
  return <dl className="mt-12 grid w-full max-w-md grid-cols-2 gap-3">{tiles.map(({ label, value }) => <div key={label} className="flex flex-col-reverse justify-end rounded-md border border-base bg-raised px-3 py-4"><dt className="mt-1 text-xs text-lo">{label}</dt><dd className="break-words font-display text-base font-bold sm:text-lg md:text-2xl">{value}</dd></div>)}</dl>;
}
