import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Logo } from '@/components/logo';
import { MessageSquareHeart, BookHeart, CalendarClock, ShieldCheck } from 'lucide-react';

const highlights = [
  {
    title: 'AI Companion',
    description: 'Compassionate, mood-aware conversations for daily check-ins.',
    icon: MessageSquareHeart,
  },
  {
    title: 'Private Journal',
    description: 'Reflect privately with prompts and progress over time.',
    icon: BookHeart,
  },
  {
    title: 'Counsellor Booking',
    description: 'Find support and book sessions based on availability.',
    icon: CalendarClock,
  },
  {
    title: 'Safe Community',
    description: 'Anonymous forums with moderation-first design.',
    icon: ShieldCheck,
  },
];

export default function LandingPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-b from-slate-50 via-teal-50 to-white">
      <div className="pointer-events-none absolute -top-24 -right-16 h-72 w-72 rounded-full bg-teal-200/40 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 -left-16 h-72 w-72 rounded-full bg-emerald-200/40 blur-3xl" />

      <section className="container mx-auto px-4 py-10 md:py-16">
        <div className="flex items-center justify-between">
          <Logo />
          <div className="flex items-center gap-2">
            <Button asChild variant="outline">
              <Link href="/demo">Live Demo</Link>
            </Button>
            <Button asChild>
              <Link href="/auth">Sign In</Link>
            </Button>
          </div>
        </div>

        <div className="mx-auto mt-14 max-w-3xl text-center md:mt-20">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700">Mental Wellness Platform</p>
          <h1 className="mt-4 font-headline text-4xl leading-tight text-slate-900 md:text-6xl">
            hearMeout helps students feel heard, supported, and connected.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base text-slate-700 md:text-lg">
            Deploy-ready landing experience with optional Firebase-powered authentication and role-based dashboards.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg">
              <Link href="/demo">Explore Demo</Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link href="/auth">Open App</Link>
            </Button>
          </div>
        </div>

        <div className="mt-12 grid gap-4 md:mt-16 md:grid-cols-2">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title} className="rounded-2xl border-slate-200/80 bg-white/90 shadow-sm backdrop-blur">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <Icon className="h-5 w-5 text-teal-700" />
                    {item.title}
                  </CardTitle>
                  <CardDescription className="text-sm text-slate-600">{item.description}</CardDescription>
                </CardHeader>
                <CardContent className="pt-0 text-sm text-slate-600">
                  Designed for real campus workflows and scalable deployment.
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>
    </main>
  );
}
