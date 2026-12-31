import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Logo } from '@/components/logo';
import { Landscape } from '@/components/landscape';

export const metadata = {
  title: 'How the student demo works | hearMeOut',
  description: 'A closer look at the student check-in, journal and sample booking flow, with a guide to where the demo stores your choices.',
};
const steps = [
  {
    name: 'Check in', href: '/demo#check-in',
    question: 'What changes when I pick a mood?',
    answer: 'Try “Tired,” then open the journal. The prompt asks what could wait until tomorrow. Pick “Focused” instead and it asks what you want to finish. Each choice has a prompt written for it.',
  },
  {
    name: 'Journal', href: '/demo#journal',
    question: 'Where does a note go?',
    answer: 'It stays in this page’s memory. You can move between the four activity tabs without losing the note. Reloading, resetting or leaving the demo clears it. Use the example text to try it out.',
  },
  {
    name: 'Booking', href: '/demo#booking',
    question: 'Can I change my mind?',
    answer: 'Choose a sample session, switch to another time, then cancel. Each change updates the summary. The demo never contacts a counsellor or reserves a real appointment.',
  },
  {
    name: 'Community', href: '/demo#community',
    question: 'Who wrote the replies?',
    answer: 'These are fictional campus conversations. Each thread has a prewritten reply so you can explore the format without signing in or posting anything.',
  },
];

export default function AboutPage() {
  return <div className="min-h-screen bg-[#faf8f1] text-[#153f38]">
    <div className="mx-auto max-w-6xl px-5 pb-12 sm:px-10">
      <header className="flex items-center justify-between border-b border-[#153f38]/20 py-5">
        <Logo/><Link href="/demo" className="rounded-full bg-[#15594f] px-4 py-2.5 text-sm text-white">Try the demo</Link>
      </header>
      <main>
        <section className="grid items-center gap-7 py-10 md:grid-cols-[1.2fr_1fr] md:gap-16 md:py-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.16em] text-[#366657]">Behind the project</p>
            <h1 className="my-5 font-headline text-5xl font-bold leading-[1.02] tracking-tight md:text-7xl">What happens after a check-in?</h1>
            <p className="max-w-lg text-lg leading-relaxed">I wanted students to see what a check-in or booking would feel like before sharing anything personal. The demo connects four activities in a single visit.</p>
          </div>
          <Landscape className="aspect-[1.6] w-full rounded-3xl md:aspect-[1.2]"/>
        </section>
        {steps.map((step,index) => <section key={step.name} className="grid gap-3 border-t border-[#153f38]/20 py-7 sm:grid-cols-[1fr_2.5fr] sm:gap-9">
          <Link href={step.href} className="flex w-fit items-center gap-2 self-start font-medium text-[#116453] hover:underline">0{index+1} · {step.name}<ArrowUpRight size={16}/></Link>
          <div><h2 className="font-headline text-3xl font-bold">{step.question}</h2><p className="mt-2 max-w-2xl leading-relaxed text-[#426059]">{step.answer}</p></div>
        </section>)}
        <section className="mt-7 rounded-3xl bg-[#123f39] p-7 text-[#f7f5eb] md:p-10">
          <h2 className="font-headline text-3xl font-bold">How I separated the demo from the accounts</h2>
          <p className="my-4 max-w-3xl leading-relaxed">The full project uses Firebase for accounts. I built the guest flow in Next.js and TypeScript so the public version works without database credentials. A link can open a specific activity, while the URL leaves out the student’s mood, note and session choice.</p>
          <a href="https://github.com/Sidkm18/hearMeout_MHSP/blob/main/src/app/demo/page.tsx" className="text-[#ffdaac] underline underline-offset-4">Read the demo code ↗</a>
        </section>
      </main>
    </div>
  </div>;
}
