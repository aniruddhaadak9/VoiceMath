import Link from 'next/link';
import { ArrowRight, Brain, Ear, Lock, Volume2 } from 'lucide-react';

import { Button } from '@/components/ui/button';

const FEATURES = [
  {
    icon: Ear,
    title: 'Answer out loud',
    description: 'Say “forty two” or “minus seven”. Your browser’s speech recognition turns it into a number.',
  },
  {
    icon: Volume2,
    title: 'Questions read aloud',
    description: 'Hear any question with built-in speech synthesis. Handy for eyes-off practice.',
  },
  {
    icon: Brain,
    title: 'Three ways to play',
    description: 'A ten-question math quiz, number-sequence puzzles, and untimed practice at three levels.',
  },
  {
    icon: Lock,
    title: 'Private by default',
    description: 'No account, no server. Scores and your name stay in this browser’s local storage.',
  },
];

const STEPS = [
  { n: '01', title: 'Pick a mode', body: 'Quiz, logical reasoning, or practice.' },
  { n: '02', title: 'Tap the mic', body: 'Allow microphone access once.' },
  { n: '03', title: 'Say the answer', body: 'Instant feedback, then the next question.' },
];

function HeroOrb() {
  const bars = [0.35, 0.6, 0.9, 0.7, 1, 0.75, 0.5, 0.85, 0.4];
  return (
    <div aria-hidden className="relative mx-auto grid size-64 place-items-center sm:size-80">
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,color-mix(in_oklch,var(--primary)_35%,transparent),transparent_65%)] blur-2xl" />
      <span className="orb-ring absolute size-40 rounded-full border border-primary/40 sm:size-48" />
      <span className="orb-ring absolute size-40 rounded-full border border-accent/40 sm:size-48" style={{ animationDelay: '1.1s' }} />
      <div className="float-soft relative grid size-40 place-items-center rounded-full bg-[radial-gradient(circle_at_30%_25%,color-mix(in_oklch,var(--accent)_85%,white),var(--primary)_55%,color-mix(in_oklch,var(--primary)_65%,black))] shadow-[0_0_0_1px_oklch(1_0_0/0.18)_inset,0_30px_80px_-20px_var(--primary)] sm:size-48">
        <div className="flex h-16 items-center gap-[6px]">
          {bars.map((h, i) => (
            <span
              key={i}
              className="wave-bar w-[5px] rounded-full bg-white/90"
              style={
                {
                  height: `${Math.round(h * 60)}px`,
                  '--wave-delay': `${(i % 4) * -0.18}s`,
                  '--wave-duration': `${1 + (i % 3) * 0.2}s`,
                } as React.CSSProperties
              }
            />
          ))}
        </div>
      </div>
      <span className="glass absolute -left-2 top-10 rounded-2xl px-3 py-2 font-mono text-sm sm:-left-6">12 + 9 = ?</span>
      <span className="glass absolute -right-2 bottom-12 rounded-2xl px-3 py-2 text-sm sm:-right-8">
        “twenty one” <span className="text-success">✓</span>
      </span>
    </div>
  );
}

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
      <section className="grid items-center gap-12 pb-20 pt-14 sm:pt-20 md:grid-cols-[1.15fr_1fr]">
        <div className="text-center md:text-left">
          <p className="fade-up inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
            <span className="size-1.5 rounded-full bg-success" /> Free · No sign-up · Works in your browser
          </p>
          <h1
            className="fade-up mt-6 font-display text-6xl leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl"
            style={{ '--delay': '0.08s' } as React.CSSProperties}
          >
            Do math <em className="text-gradient pr-2">out loud.</em>
          </h1>
          <p
            className="fade-up mx-auto mt-6 max-w-md text-lg text-muted-foreground md:mx-0"
            style={{ '--delay': '0.16s' } as React.CSSProperties}
          >
            VoiceMath is a quick mental-math trainer. Hear a question, say the answer, and watch your
            personal best climb.
          </p>
          <div
            className="fade-up mt-9 flex flex-col justify-center gap-3 sm:flex-row md:justify-start"
            style={{ '--delay': '0.24s' } as React.CSSProperties}
          >
            <Button asChild size="lg">
              <Link href="/quiz">
                Start the quiz <ArrowRight aria-hidden />
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="/practice">Practice mode</Link>
            </Button>
          </div>
        </div>
        <div className="fade-up" style={{ '--delay': '0.2s' } as React.CSSProperties}>
          <HeroOrb />
        </div>
      </section>

      <section aria-labelledby="features" className="pb-20">
        <h2 id="features" className="sr-only">
          Features
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {FEATURES.map(({ icon: Icon, title, description }) => (
            <li key={title} className="glass group rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1">
              <div className="grid size-11 place-items-center rounded-2xl bg-primary/12 text-primary ring-1 ring-primary/20">
                <Icon aria-hidden className="size-5" />
              </div>
              <h3 className="mt-5 text-lg font-semibold tracking-tight">{title}</h3>
              <p className="mt-1.5 text-muted-foreground">{description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="how" className="glass rounded-[2rem] p-6 sm:p-10">
        <h2 id="how" className="font-display text-3xl sm:text-4xl">
          How it works
        </h2>
        <ol className="mt-8 grid gap-6 sm:grid-cols-3">
          {STEPS.map((s) => (
            <li key={s.n}>
              <span className="font-mono text-sm text-primary">{s.n}</span>
              <p className="mt-2 font-semibold">{s.title}</p>
              <p className="mt-1 text-sm text-muted-foreground">{s.body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 border-t pt-5 text-sm text-muted-foreground">
          Voice input uses your browser’s built-in speech recognition (Chrome, Edge and Safari). In other
          browsers you can type your answers instead.
        </p>
      </section>
    </div>
  );
}
