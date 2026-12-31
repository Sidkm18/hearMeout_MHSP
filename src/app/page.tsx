import { accountsEnabled } from '@/lib/firebase';
import Link from 'next/link';
import { ArrowUpRight, BookOpen, CalendarDays, MessagesSquare } from 'lucide-react';
import { Logo } from '@/components/logo';
import { Landscape } from '@/components/landscape';

const activities = [
  { title: 'Check in', tab: 'check-in', text: 'Pick a mood and try a short conversation about campus life.', icon: MessagesSquare },
  { title: 'Write a note', tab: 'journal', text: 'Use a reflection prompt to capture one moment from the day.', icon: BookOpen },
  { title: 'Plan a session', tab: 'booking', text: 'Compare sample times and see how a counselling booking works.', icon: CalendarDays },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#faf8f1] text-[#153f38]">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[#153f38]/15 py-5">
          <Logo />
          <div className="flex items-center gap-5">
            <Link href="/about" className="hidden text-sm font-medium hover:underline sm:block">How it works</Link>
            <Link href={accountsEnabled ? '/auth' : '/demo'} className="rounded-full border border-[#153f38]/40 px-5 py-2 text-sm hover:bg-white">{accountsEnabled ? 'Sign in' : 'Open demo'}</Link>
          </div>
        </header>
        <main>
          <div className="grid items-center gap-9 py-12 md:grid-cols-2 lg:gap-16 lg:py-20">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.19em] text-teal-800">Student wellbeing</p>
              <h1 className="my-5 font-headline text-[clamp(3.6rem,6.8vw,6.3rem)] font-bold leading-[.96] tracking-[-.045em]">
                A moment<br />between classes.
              </h1>
              <p className="max-w-md text-lg leading-relaxed text-[#48625d]">
                Pick a mood, get a journal prompt and explore sample counselling sessions. Try the campus experience without creating an account.
              </p>
              <Link href="/demo" className="mt-7 inline-flex items-center gap-4 rounded-full bg-[#15594f] px-6 py-3.5 font-medium text-white hover:bg-[#103f38]">
                Try the student demo <ArrowUpRight size={19} aria-hidden />
              </Link>
              <p className="mt-3 text-sm text-[#48625d]">Fictional sessions · No messages sent</p>
            </div>
            <Landscape className="aspect-[1.25] w-full rounded-t-[50%] rounded-b-3xl" />
          </div>
          <nav aria-label="Demo activities" className="grid gap-6 border-t border-[#153f38]/20 py-9 md:grid-cols-3 md:gap-10">
            {activities.map(({ title, tab, text, icon: Icon }) => (
              <Link key={tab} href={'/demo#' + tab} className="group">
                <h2 className="flex items-center gap-3 text-lg font-bold group-hover:underline">
                  <Icon size={20} aria-hidden />{title}<ArrowUpRight size={16} aria-hidden />
                </h2>
                <p className="mt-2 max-w-sm leading-relaxed text-[#48625d]">{text}</p>
              </Link>
            ))}
          </nav>
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-[#e7efe6] p-6 sm:p-9">
            <div><h2 className="font-headline text-3xl font-bold">Curious about the project?</h2>
              <p className="mt-1 max-w-xl text-[#375a51]">See how one check-in changes your journal and why a refresh clears the demo.</p>
            </div>
            <Link href="/about" className="inline-flex items-center gap-2 font-medium underline underline-offset-4">How it works <ArrowUpRight size={16}/></Link>
          </div>
        </main>
      </div>
    </div>
  );
}
