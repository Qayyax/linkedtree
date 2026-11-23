import { ShopItem } from "../types";

export default function ShopCard({ title, tag, prompt, cta, href, bg, icon: Icon }: ShopItem) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={{ background: bg }}
      className="retro-card group flex h-full flex-col rounded-3xl p-4 text-night"
    >
      <span className="flex items-center justify-between gap-2">
        <span className="rounded-full bg-night px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-paper">
          {tag}
        </span>
        <Icon className="text-2xl text-court transition-transform group-hover:-rotate-12" aria-hidden />
      </span>
      <span className="mt-3 block font-retro text-2xl leading-[1.05]">{title}</span>
      <span className="mt-1.5 block flex-1 text-sm leading-snug text-night/75">{prompt}</span>
      <span className="mt-4 inline-flex w-fit items-center gap-1 rounded-full bg-night px-4 py-2 text-sm font-bold text-paper transition-transform group-hover:translate-x-1">
        {cta} <span aria-hidden>→</span>
      </span>
    </a>
  );
}
