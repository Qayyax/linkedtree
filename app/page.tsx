import TrainingCard from "./components/training-card";
import LinkRow from "./components/link-row";
import ShopCard from "./components/shop-card";
import { links, shops, COFFEE_URL, EMAIL } from "./linksData";
import { FaMugHot, FaEnvelope } from "react-icons/fa6";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mt-6 flex items-center gap-3 font-retro text-sm uppercase tracking-[0.2em] text-lilac">
      <span className="h-0.5 w-6 bg-hot" aria-hidden />
      {children}
      <span className="h-0.5 flex-1 bg-lilac/25" aria-hidden />
    </h2>
  );
}

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-[460px] flex-col gap-4 px-4 pb-16 pt-10">
      <header className="relative mb-2 overflow-hidden rounded-3xl border-3 border-night bg-grape/60 px-5 pb-6 pt-7 shadow-[6px_6px_0_0_var(--color-night)]">
        <div
          className="retro-sun absolute -right-10 -top-10 size-40 rounded-full opacity-90"
          aria-hidden
        />
        <span className="relative inline-block -rotate-2 rounded-full border-2 border-night bg-hot px-3 py-0.5 font-retro text-xs uppercase tracking-widest text-night">
          ★ Daily gym logs ★
        </span>
        <h1 className="relative mt-3 font-retro text-6xl leading-[0.9] text-paper [text-shadow:4px_4px_0_var(--color-night)]">
          TifeLogs
        </h1>
        <p className="relative mt-4 max-w-[34ch] text-lg leading-snug text-paper/90">
          Building my best body in public. I film my lifts every day, run, cycle, take photos and
          I&apos;m learning French.
        </p>
      </header>

      <TrainingCard />

      <SectionLabel>Shop</SectionLabel>
      <div className="grid grid-cols-2 gap-3">
        {shops.map((s, i) => (
          <div key={s.href} className="rise" style={{ "--i": i } as React.CSSProperties}>
            <ShopCard {...s} />
          </div>
        ))}
      </div>

      <SectionLabel>Follow along</SectionLabel>
      <ul className="flex flex-col gap-3">
        {links.map((l) => (
          <li key={l.href}>
            <LinkRow {...l} />
          </li>
        ))}
      </ul>

      <SectionLabel>Support</SectionLabel>
      <section className="grid gap-3">
        <a
          href={COFFEE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-4 rounded-2xl border-2 border-dashed border-lilac/60 p-4 transition-colors hover:border-sun hover:bg-paper/10"
        >
          <FaMugHot className="text-3xl text-sun" aria-hidden />
          <span className="flex-1">
            <span className="block font-retro text-lg leading-tight">
              Enjoy the content? Buy me a coffee
            </span>
            <span className="block text-sm text-paper/80">It helps me keep making the logs.</span>
          </span>
        </a>
        <a
          href={`mailto:${EMAIL}`}
          className="group flex items-center gap-4 rounded-2xl border-2 border-dashed border-lilac/60 p-4 transition-colors hover:border-sun hover:bg-paper/10"
        >
          <FaEnvelope className="text-3xl text-sun" aria-hidden />
          <span className="flex-1">
            <span className="block font-retro text-lg leading-tight">
              Want a plan made for you? Email me
            </span>
            <span className="block text-sm text-paper/80">{EMAIL}</span>
          </span>
        </a>
      </section>

      <footer className="mt-8 text-center font-retro text-sm text-lilac/80">
        © 2026 Tife Olatunji · lift. log. repeat.
      </footer>
    </main>
  );
}
