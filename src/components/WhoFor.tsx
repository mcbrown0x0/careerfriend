import { Reveal } from "./Reveal";
import { Heart } from "./Doodles";

const situations = [
  { text: "I'm interested in IT, but I have no experience.", tone: "bg-sage text-forest-dark" },
  { text: "I've been applying for jobs, but I'm not getting interviews.", tone: "bg-white text-charcoal" },
  { text: "I have experience, but I want a better opportunity.", tone: "bg-peach text-forest-dark" },
  { text: "I'm thinking about changing my career.", tone: "bg-white text-charcoal" },
  { text: "I could use someone with technical experience to guide me.", tone: "bg-sage text-forest-dark" },
  { text: "I'm not really sure what my next step should be.", tone: "bg-peach text-forest-dark" },
];

export function WhoFor() {
  return (
    <section id="welcome" className="section overflow-hidden">
      <div className="wrap">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow mb-3">sound familiar?</p>
          <h2 className="h2 text-balance">Wherever You Are in Your Career, You&apos;re Welcome Here.</h2>
          <p className="mt-5 text-lg text-charcoal-soft">
            Here are a few example situations. Maybe one of them sounds a lot like yours.
          </p>
        </Reveal>

        <ul className="mx-auto mt-14 flex max-w-3xl flex-col gap-4 sm:gap-5" aria-label="Situations I can help with">
          {situations.map(({ text, tone }, i) => {
            const right = i % 2 === 1;
            return (
              <Reveal
                as="li"
                key={text}
                x={right ? 24 : -24}
                delay={0.05}
                className={`flex ${right ? "justify-end" : "justify-start"}`}
              >
                <p
                  className={`max-w-[88%] px-6 py-4 font-serif text-xl leading-snug shadow-soft sm:max-w-[30rem] sm:px-7 sm:py-5 sm:text-2xl ${tone} ${
                    right ? "rounded-[1.75rem] rounded-br-md" : "rounded-[1.75rem] rounded-bl-md"
                  } ${i % 3 === 0 ? "rotate-[-0.8deg]" : i % 3 === 1 ? "rotate-[0.8deg]" : "rotate-[-0.3deg]"}`}
                >
                  <span aria-hidden="true">&ldquo;</span>
                  {text}
                  <span aria-hidden="true">&rdquo;</span>
                </p>
              </Reveal>
            );
          })}

          <Reveal as="li" x={-24} delay={0.1} className="mt-6 flex items-end gap-3 sm:gap-4">
            <span
              className="mb-1 grid h-12 w-12 shrink-0 place-items-center rounded-full bg-forest font-hand text-2xl font-bold text-cream"
              aria-hidden="true"
            >
              E
            </span>
            <div className="relative rounded-[1.75rem] rounded-bl-md bg-forest px-6 py-5 text-lg leading-relaxed text-cream shadow-lift sm:px-8 sm:py-6 sm:text-xl">
              <p>
                If any of these sound familiar, feel free to reach out. We can talk through your situation and see
                what makes sense for you.
              </p>
              <Heart className="absolute -right-2 -top-3 h-7 w-7 rotate-12 text-peach" />
            </div>
          </Reveal>
        </ul>
      </div>
    </section>
  );
}
