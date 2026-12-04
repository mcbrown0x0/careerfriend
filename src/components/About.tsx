import { Reveal } from "./Reveal";
import { Heart, Sprig } from "./Doodles";
import { Signature } from "./Signature";

export function About() {
  return (
    <section id="about" className="section">
      <div className="wrap grid grid-cols-1 items-start gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal className="lg:sticky lg:top-28">
          <p className="eyebrow mb-3">pull up a chair</p>
          <h2 className="h2 text-balance">A Little About the Person Behind CareerFriend.</h2>
          <div className="mt-8 hidden items-end gap-4 lg:flex" aria-hidden="true">
            <Sprig className="h-36 w-28 text-forest-soft" />
            <Heart className="mb-3 h-8 w-8 rotate-12 text-peach-deep" />
          </div>
        </Reveal>

        {/* the letter */}
        <Reveal delay={0.1} className="relative">
          <div
            className="absolute -top-3 left-10 z-10 h-7 w-24 -rotate-3 rounded-sm bg-peach/80 shadow-sm"
            aria-hidden="true"
          />
          <div
            className="absolute -top-2 right-12 z-10 hidden h-7 w-20 rotate-6 rounded-sm bg-sage-deep/80 shadow-sm sm:block"
            aria-hidden="true"
          />
          <article className="relative rotate-[0.6deg] rounded-[1.75rem] border border-sage bg-white px-7 pb-10 pt-12 shadow-lift sm:px-12 sm:pb-12 sm:pt-14">
            <p className="mb-6 font-hand text-4xl font-bold text-forest sm:text-5xl">Hey, I&apos;m Eric!</p>

            <div className="space-y-5 text-lg leading-[1.8] text-charcoal sm:text-[1.15rem]">
              <p>
                I&apos;m a technology professional who&apos;s passionate about helping people find better career
                opportunities.
              </p>
              <p>
                Over the past four years, I&apos;ve worked with individuals from different backgrounds, including
                people who were completely new to IT and professionals who wanted to take the next step in their
                careers.
              </p>
              <p>
                I know how overwhelming job searching can sometimes feel. Writing resumes, sending applications,
                preparing for interviews, and figuring out what employers are looking for can take a lot of time and
                energy.
              </p>
              <p className="font-serif text-xl font-medium text-forest-dark sm:text-2xl">
                That&apos;s where I come in.
              </p>
              <p>
                I enjoy working closely with people, sharing what I&apos;ve learned, and helping them find a path that
                makes sense for their individual situation.
              </p>
              <p>
                I&apos;m not a big agency or a recruiter. When you reach out,{" "}
                <span className="rounded bg-peach/60 px-1.5 py-0.5 font-medium">you&apos;re talking directly to me.</span>
              </p>
            </div>

            <div className="mt-8 flex justify-end">
              <Signature />
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}

