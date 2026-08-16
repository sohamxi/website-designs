import Image from "next/image";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Reveal } from "@/components/Reveal";
import { DayField } from "@/components/DayField";
import { TurnBand } from "@/components/TurnBand";
import { EnquiryForm } from "@/components/EnquiryForm";
import { ChapterImage } from "@/components/ChapterImage";

const villas = [
  {
    name: "Sea Almond",
    line: "Closest to the water. The tide is your ceiling fan.",
    body: "The three Sea Almond villas stand behind the last line of palms, near enough to hear the water turn over. The verandah daybed faces the horizon, and the outdoor shower is open to the sky.",
    facts: "three villas · two guests each · sea verandah · outdoor shower",
    main: { src: "/images/villa-seaalmond.jpg", alt: "A shaded villa verandah opening straight onto the sea." },
    second: { src: "/images/villa-bath.jpg", alt: "A stone tub by a louvred window with pale sea light." },
    detail: { src: "/images/villa-shower.jpg", alt: "A private outdoor shower in laterite stone, open to the sky." },
  },
  {
    name: "Cashew",
    line: "In the grove, where the afternoon light falls in stripes.",
    body: "Four villas deep in the coconut grove, each with a walled garden court. Breakfast arrives on the verandah; the louvres do their slow work with the light all afternoon.",
    facts: "four villas · two to three guests · garden court · deep verandah",
    main: { src: "/images/villa-cashew.jpg", alt: "Striped afternoon light across a linen bed in a grove villa." },
    second: { src: "/images/villa-breakfast.jpg", alt: "Breakfast of poee, fruit and filter coffee laid on a verandah table." },
    detail: { src: "/images/villa-court.jpg", alt: "A small walled garden court with a bench under a young jackfruit tree." },
  },
  {
    name: "Jackfruit",
    line: "The furthest and the stillest, for staying a while.",
    body: "The two Jackfruit villas sit apart from everything, each with its own pool and a small pantry kitchen. For guests who mean to stay long enough to cook a little, and to be left alone.",
    facts: "two villas · two guests each · private pool · pantry kitchen",
    main: { src: "/images/villa-jackfruit.jpg", alt: "A still private pool beside a villa wall in deep palm shade." },
    second: { src: "/images/villa-sitting.jpg", alt: "A cane armchair and warm lamp in a quiet villa sitting room at dusk." },
    detail: { src: "/images/villa-pantry.jpg", alt: "A small teak pantry kitchen at dusk, shelves of ceramic jars and fruit." },
  },
];

const dayList = [
  "The tide chart, consulted lazily.",
  "A book, face-down since Tuesday.",
  "The walk to the chapel and back, for no reason.",
  "Fish curry rice at one.",
  "The verandah, the rain, the whole afternoon.",
];

const experiences = [
  { src: "/images/exp-kayak.jpg", alt: "A lone kayaker far up a misty palm-lined backwater at dawn.", title: "The backwater, by kayak", line: "Dawn on the Sal, while the mist is still on the water." },
  { src: "/images/exp-market.jpg", alt: "A vendor's hands arranging small silver fish beside kokum at a market stall.", title: "Betul market, at six", line: "Choose the fish; the kitchen does the rest." },
  { src: "/images/exp-fort.jpg", alt: "Laterite ramparts of Cabo de Rama fort above a pale sea.", title: "Cabo de Rama, before the heat", line: "Old ramparts above the sea, twenty minutes south." },
  { src: "/images/exp-monsoon.jpg", alt: "Monsoon rain pouring off a verandah roof past a steaming cup of chai.", title: "The monsoon, from the verandah", line: "Chai, rain on the tiles, nowhere to be." },
  { src: "/images/exp-beach.jpg", alt: "A distant figure walking an empty beach at first light.", title: "The long beach, walked slowly", line: "Four kilometres of sand, usually yours." },
  { src: "/images/exp-feni.jpg", alt: "A small glass of cloudy urrak with lime on a teak bar table at night.", title: "Feni, after dark", line: "Cashew and coconut, explained properly at the bar." },
];

const goodToKnow = [
  { q: "Getting there", a: "Dabolim airport is an hour north. We send a car; tell us your flight." },
  { q: "Rates", a: "On enquiry, all meals included. December fills first." },
  { q: "The monsoon", a: "We stay open. June to September is the green season, and our favourite." },
  { q: "Children", a: "Villas sleep two; Cashew takes a third bed happily." },
  { q: "Food", a: "One kitchen, no menu. Tell us what you cannot eat." },
  { q: "Wifi", a: "Yes, and it reaches the hammock. Televisions, no." },
];

export default function Home() {
  return (
    <>
      <Nav />
      <DayField />
      <main id="top">
        <Hero />

        {/* MORNING · the idea — a transparent window onto the DayField:
            the light turns dawn→day while these lines surface. */}
        <section
          id="idea"
          aria-label="The idea"
          className="px-6 md:px-12 motion-reduce:bg-gradient-to-b motion-reduce:from-dawn motion-reduce:to-day"
        >
          <div className="mx-auto max-w-[40rem] py-32 text-center md:py-44">
            <h2 className="sr-only">The idea</h2>
            <Reveal>
              <p className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.4] text-ink">
                In Goa there is an old word: <em className="italic">susegad</em>.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-8 font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.4] text-ink">
                It does not mean laziness. It means the contentment of a day
                that is enough.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <p className="mt-8 font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.4] text-ink">
                We built Slow Waves for that word.
              </p>
            </Reveal>
            <Reveal delay={0.45}>
              <p className="mx-auto mt-12 max-w-[30rem] text-[1.0625rem] font-light leading-[1.8] text-ink/75">
                No itineraries. No activity desk. No wake-up calls. The tide
                keeps the only schedule, and it is not strict.
              </p>
            </Reveal>
          </div>
        </section>

        {/* LATE MORNING · the place */}
        <section aria-label="The place" className="bg-day">
          <figure className="exhale relative h-[60vh] w-full overflow-hidden md:h-[80vh]">
            <Image
              src="/images/resort-headland.jpg"
              alt="The resort's villa rooftops scattered through a coconut grove above a quiet curve of beach, seen from the headland."
              fill
              sizes="100vw"
              className="object-cover"
            />
          </figure>
          <div className="mx-auto grid max-w-[1400px] grid-cols-12 items-start gap-x-6 gap-y-16 px-6 py-28 md:px-12 md:py-36">
            <div className="col-span-12 md:col-start-2 md:col-span-5">
              <Reveal>
                <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.1] text-ink">
                  The quiet coast.
                </h2>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="mt-8 max-w-[34rem] text-[1.0625rem] font-light leading-[1.8] text-ink/75">
                  An hour south of the airport, Goa empties out. Laterite lanes
                  run through coconut groves to the waterline, canoes come in
                  with the morning&rsquo;s catch, and the loudest thing all
                  afternoon is the crows arguing in the palms.
                </p>
              </Reveal>
              <Reveal delay={0.25}>
                <p className="mt-6 max-w-[34rem] text-[1.0625rem] font-light leading-[1.8] text-ink/75">
                  Nine villas under the palms, a kitchen with twelve seats, a
                  pool in the grove, and the beach at the end of the lane.
                  That is the whole property, on purpose.
                </p>
              </Reveal>
            </div>
            <div className="col-span-12 md:col-start-8 md:col-span-4 md:-mt-24">
              <Reveal delay={0.1}>
                <figure className="exhale relative aspect-[4/3] overflow-hidden">
                  <Image
                    src="/images/place-lane.jpg"
                    alt="A red laterite lane through a coconut grove, dappled with late-morning shadow."
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover"
                  />
                </figure>
              </Reveal>
            </div>
          </div>
        </section>

        {/* AFTERNOON · the villas (peak) — rich and legible: one full row
            per villa, gallery of three frames, alternating sides; the third
            breaks the alternation with a full-width composition. */}
        <section id="villas" aria-label="The villas" className="scroll-mt-16 bg-day">
          {/* The chapter's image becomes its environment (signature). */}
          <ChapterImage
            src="/images/villa-exterior.jpg"
            alt="A laterite and whitewash villa with a deep teak verandah, standing among old coconut palms with the sea beyond."
          />
          <div className="mx-auto max-w-[1400px] px-6 md:px-12">
            <div className="grid grid-cols-12 gap-6 pt-20 md:pt-28">
              <div className="col-span-12 md:col-span-8">
                <Reveal>
                  <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.1] text-ink">
                    Nine villas,
                    <br />
                    three shades of quiet.
                  </h2>
                </Reveal>
              </div>
            </div>

            <div className="space-y-24 pb-28 pt-16 md:space-y-32 md:pb-40 md:pt-20">
              {villas.map((villa, i) => (
                <article
                  key={villa.name}
                  className="grid grid-cols-12 items-start gap-x-6 gap-y-8"
                >
                  {/* gallery trio */}
                  <div
                    className={`col-span-12 md:col-span-7 ${i === 1 ? "md:order-2 md:col-start-6" : ""}`}
                  >
                    <Reveal>
                      <div className="grid grid-cols-12 gap-3 md:gap-4">
                        <figure className="exhale relative col-span-8 aspect-[4/5] overflow-hidden">
                          <Image src={villa.main.src} alt={villa.main.alt} fill sizes="(min-width: 768px) 38vw, 66vw" className="object-cover" />
                        </figure>
                        <div className="col-span-4 grid gap-3 md:gap-4">
                          <figure className="exhale relative aspect-[4/5] overflow-hidden">
                            <Image src={villa.second.src} alt={villa.second.alt} fill sizes="(min-width: 768px) 18vw, 33vw" className="object-cover" />
                          </figure>
                          <figure className="exhale relative aspect-[4/5] overflow-hidden">
                            <Image src={villa.detail.src} alt={villa.detail.alt} fill sizes="(min-width: 768px) 18vw, 33vw" className="object-cover" />
                          </figure>
                        </div>
                      </div>
                    </Reveal>
                  </div>
                  {/* text */}
                  <div
                    className={`col-span-12 md:col-span-4 ${i === 1 ? "md:order-1 md:col-start-1" : "md:col-start-9"}`}
                  >
                    <Reveal delay={0.1}>
                      <h3 className="font-display text-3xl text-ink md:text-4xl">
                        {villa.name}
                      </h3>
                      <p className="mt-3 font-display text-xl italic leading-[1.4] text-ink/80">
                        {villa.line}
                      </p>
                      <p className="mt-5 text-[1.0625rem] font-light leading-[1.8] text-ink/75">
                        {villa.body}
                      </p>
                      <p className="mt-5 text-sm font-light text-ink/70">
                        {villa.facts}
                      </p>
                      <a
                        href="#enquire"
                        className="link-tide mt-6 inline-flex min-h-11 items-center text-[0.8125rem] uppercase tracking-[0.14em] text-kokum"
                      >
                        Enquire for dates
                      </a>
                    </Reveal>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* the day turns: afternoon into dusk */}
        <TurnBand
          id="t-dusk"
          from="var(--color-day)"
          to="var(--color-dusk)"
          line="The light goes early on this coast."
          lineClass="text-ink/80"
          className="h-[100vh]"
        />

        {/* DUSK · the table */}
        <section
          id="table"
          aria-label="The table"
          className="on-dark scroll-mt-16 bg-dusk"
        >
          {/* The chapter's image becomes its environment (signature). */}
          <ChapterImage
            src="/images/table-room.jpg"
            alt="The open-sided dining room at dusk: one long table set for twelve, candles lit, garden darkness beyond."
          />
          <div className="mx-auto grid max-w-[1400px] grid-cols-12 items-center gap-x-6 gap-y-16 px-6 py-28 md:px-12 md:py-36">
            <div className="col-span-12 md:col-span-6">
              <figure className="exhale relative aspect-[3/2] overflow-hidden">
                <Image
                  src="/images/food-fish.jpg"
                  alt="A whole reef fish grilled over coconut-husk coals, on a banana leaf with lime."
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </figure>
              <figure className="exhale relative mt-4 ml-auto aspect-[3/2] w-2/3 overflow-hidden md:mt-6">
                <Image
                  src="/images/table-poee.jpg"
                  alt="Warm poee bread torn open beside white butter and a glass of dark kokum, by candlelight."
                  fill
                  sizes="(min-width: 768px) 33vw, 66vw"
                  className="object-cover"
                />
              </figure>
            </div>
            <div className="col-span-12 md:col-start-8 md:col-span-5">
              <Reveal>
                <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.1] text-bone">
                  Dinner is whatever the boats brought in.
                </h2>
              </Reveal>
              <Reveal delay={0.15}>
                <ul className="mt-10 space-y-4 font-display text-2xl leading-[1.5] text-amber">
                  <li>Poee, still warm, with white butter and salt.</li>
                  <li>Reef fish over coconut-husk coals.</li>
                  <li>Kokum, sour and cold, at noon.</li>
                  <li>Urrak in April. Feni after dark.</li>
                </ul>
              </Reveal>
              <Reveal delay={0.3}>
                <p className="mt-10 max-w-[30rem] text-[1.0625rem] font-light leading-[1.8] text-bone/75">
                  One kitchen, twelve seats, no menu. Mornings are poee and
                  fruit and filter coffee on your own verandah; dinner is the
                  long table, or a quiet one for two. Tell us what you cannot
                  eat. The rest is the day&rsquo;s decision.
                </p>
              </Reveal>
              <Reveal delay={0.4}>
                <figure className="exhale relative mt-8 aspect-[3/2] w-3/4 overflow-hidden">
                  <Image
                    src="/images/kitchen-fire.jpg"
                    alt="The cook in profile at a wood-fired clay stove, flame light on copper pots."
                    fill
                    sizes="(min-width: 768px) 30vw, 75vw"
                    className="object-cover"
                  />
                </figure>
              </Reveal>
            </div>
          </div>
        </section>

        {/* the day turns: dusk into night */}
        <TurnBand
          id="t-night"
          from="var(--color-dusk)"
          to="var(--color-night)"
          line="The sea is louder after dark."
          lineClass="text-bone/85"
          className="h-[112vh]"
        />

        {/* NIGHT · the days */}
        <section
          id="days"
          aria-label="The days"
          className="on-dark scroll-mt-16 bg-night"
        >
          {/* The chapter's image becomes its environment (signature). */}
          <ChapterImage
            src="/images/night-verandah.jpg"
            alt="A lantern-lit verandah at night, deep green darkness beyond."
          />
          <div className="mx-auto grid max-w-[1400px] grid-cols-12 gap-6 px-6 py-28 md:px-12 md:py-36">
            <div className="col-span-12 md:col-start-2 md:col-span-7">
              <Reveal>
                <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.1] text-bone">
                  What a day holds here.
                </h2>
              </Reveal>
              <ul className="mt-14 space-y-8">
                {dayList.map((item, i) => (
                  <Reveal
                    as="li"
                    key={item}
                    delay={i * 0.08}
                    className="font-display text-[clamp(1.5rem,2.5vw,2rem)] leading-[1.4] text-bone/90"
                  >
                    {item}
                  </Reveal>
                ))}
              </ul>
              <Reveal delay={0.2}>
                <p className="mt-14 max-w-[32rem] text-[1.0625rem] font-light leading-[1.8] text-bone/70">
                  And when a day wants a shape, these are close at hand. If
                  you need more than this, the loud Goa is two hours north.
                  We will draw you a map. You will not use it.
                </p>
              </Reveal>
            </div>

            {/* Six days, given shape: staggered on desktop, a hand-swipe
                band on touch (asset-driven interaction). */}
            <div className="col-span-12 mt-14 md:mt-20">
              <ul className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-6 md:grid md:grid-cols-12 md:gap-x-6 md:gap-y-16 md:overflow-visible md:pb-0">
                {experiences.map((exp, i) => (
                  <Reveal
                    as="li"
                    key={exp.title}
                    delay={(i % 3) * 0.08}
                    className={`w-[78vw] flex-none snap-start sm:w-[55vw] md:w-auto ${
                      i % 3 === 0
                        ? "md:col-span-5"
                        : i % 3 === 1
                          ? "md:col-span-4 md:mt-14"
                          : "md:col-span-3 md:mt-6"
                    }`}
                  >
                    <figure className="exhale relative aspect-[3/2] overflow-hidden">
                      <Image
                        src={exp.src}
                        alt={exp.alt}
                        fill
                        sizes="(min-width: 768px) 33vw, 78vw"
                        className="object-cover"
                      />
                    </figure>
                    <h3 className="mt-5 font-display text-2xl text-bone">
                      {exp.title}
                    </h3>
                    <p className="mt-2 text-[0.9375rem] font-light leading-[1.7] text-bone/70">
                      {exp.line}
                    </p>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* LATE NIGHT · the ask */}
        <section
          id="enquire"
          aria-label="Enquire"
          className="on-dark scroll-mt-16 bg-night [color-scheme:dark]"
        >
          <div className="mx-auto grid max-w-[1400px] grid-cols-12 gap-x-6 gap-y-14 border-t border-bone/10 px-6 py-28 md:px-12 md:py-36">
            <div className="col-span-12 md:col-span-4">
              <Reveal>
                <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.1] text-bone">
                  Come stay
                  <br />a while.
                </h2>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="mt-8 max-w-[26rem] text-[1.0625rem] font-light leading-[1.8] text-bone/70">
                  Tell us your dates and who is coming. A person replies, not a
                  system, within a day.
                </p>
              </Reveal>
              <Reveal delay={0.25}>
                <figure className="exhale relative mt-10 aspect-[3/2] overflow-hidden">
                  <Image
                    src="/images/pool-dusk.jpg"
                    alt="Two guests at the edge of the pool at dusk, feet in the water, lanterns lit."
                    fill
                    sizes="(min-width: 768px) 30vw, 100vw"
                    className="object-cover"
                  />
                </figure>
              </Reveal>
            </div>
            <div className="col-span-12 md:col-start-6 md:col-span-7">
              <Reveal delay={0.2}>
                <EnquiryForm />
              </Reveal>
              <Reveal delay={0.3}>
                <dl className="mt-16 grid gap-x-10 gap-y-8 border-t border-bone/10 pt-10 sm:grid-cols-2">
                  {goodToKnow.map((item) => (
                    <div key={item.q}>
                      <dt className="text-[0.8125rem] uppercase tracking-[0.14em] text-bone/60">
                        {item.q}
                      </dt>
                      <dd className="mt-2 text-[0.9375rem] font-light leading-[1.7] text-bone/80">
                        {item.a}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>
          </div>
        </section>

        <footer className="on-dark bg-night">
          <div className="mx-auto max-w-[1400px] border-t border-bone/10 px-6 py-16 md:px-12">
            <p className="max-w-[34rem] font-display text-xl leading-[1.6] text-bone/85">
              Open all year. The monsoon is not a problem; it is the best
              weather we have.
            </p>
            <div className="mt-12 flex flex-col gap-8 text-sm font-light text-bone/70 md:flex-row md:items-end md:justify-between">
              <div>
                <p>Slow Waves · Cabo de Rama Road, Canacona, Goa 403702</p>
                <a href="mailto:hello@slowwaves.in" className="link-tide mt-2 inline-block text-bone/80">
                  hello@slowwaves.in
                </a>
              </div>
              <nav aria-label="Footer" className="flex gap-8">
                <a href="#villas" className="link-tide">Villas</a>
                <a href="#table" className="link-tide">Table</a>
                <a href="#days" className="link-tide">Days</a>
                <a href="#enquire" className="link-tide">Enquire</a>
              </nav>
              <p>© 2026 Slow Waves</p>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
