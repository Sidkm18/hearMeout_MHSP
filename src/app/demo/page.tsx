'use client';

import { useEffect, useState } from 'react';
import { BookOpen, CalendarDays, Check, Cloud, Leaf, Sun, RotateCcw } from 'lucide-react';
import { Logo } from '@/components/logo';
import { Landscape } from '@/components/landscape';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const moods = [
  { name: 'Calm', icon: Leaf, prompt: 'What helped you feel settled today?' },
  { name: 'Tired', icon: Cloud, prompt: 'What could wait until tomorrow?' },
  { name: 'Focused', icon: Sun, prompt: 'What would you like to finish while you have this energy?' },
];
const topics = [
  ['Exams are getting close.', 'Is there one small topic you could start with today?'],
  ['I miss my friends.', 'Who would you enjoy catching up with after class?'],
  ['I finished a big project!', 'What part of the project are you proudest of?'],
];
const sessions = [
  ['Dr. Meera Shah', 'Tue · 4:00 pm', 'Video call'],
  ['Aman Rao', 'Thu · 11:30 am', 'Peer support'],
  ['Dr. Neha Iyer', 'Fri · 2:15 pm', 'In person'],
];
const discussions = [
  ['How do you reset after a rough week?', 'CalmFox27', 'I take the long walk back from the library with a friend.'],
  ['How do you balance placements and class?', 'SunnyPanda08', 'I keep one evening a week free of interview prep.'],
  ['Any small wins today?', 'WiseLion42', 'I finally asked a question in my seminar.'],
];
const tabs = ['check-in', 'journal', 'booking', 'community'];
const panel = 'rounded-3xl border border-[#d5dfd7] bg-white p-5 sm:p-8';
const title = 'font-headline text-3xl font-bold leading-tight';
const choice = 'rounded-2xl border border-[#bdcfc8] px-4 py-3 text-left hover:bg-[#eef5ef] aria-pressed:border-[#15594f] aria-pressed:bg-[#15594f] aria-pressed:text-white';
const action = 'rounded-full bg-[#15594f] px-5 py-3 font-medium text-white hover:bg-[#103f38] disabled:opacity-50';

export default function DemoPage() {
  const [tab, setTab] = useState('check-in');
  const [mood, setMood] = useState('');
  const [topic, setTopic] = useState<number | null>(null);
  const [draft, setDraft] = useState('');
  const [note, setNote] = useState('');
  const [slot, setSlot] = useState<number | null>(null);
  const prompt = moods.find(item => item.name === mood)?.prompt ?? 'What gave you energy today?';

  useEffect(() => {
    const openSection = () => {
      const section = window.location.hash.slice(1);
      setTab(tabs.includes(section) ? section : 'check-in');
    };
    openSection();
    window.addEventListener('hashchange', openSection);
    return () => window.removeEventListener('hashchange', openSection);
  }, []);

  function changeSection(section: string) {
    setTab(section);
    window.history.replaceState(null, '', '#' + section);
  }

  function reset() {
    setMood(''); setTopic(null); setSlot(null); setDraft(''); setNote('');
    changeSection('check-in');
  }

  return (
    <div className="min-h-screen bg-[#faf8f1] text-[#153f38]">
      <div className="mx-auto max-w-6xl px-4 pb-12 sm:px-8">
        <header className="flex items-center justify-between py-5">
          <Logo />
          <button className="flex items-center gap-2 rounded-full border border-[#153f38]/30 px-4 py-2 text-sm hover:bg-white" onClick={reset}>
            <RotateCcw size={15} aria-hidden /> Reset demo
          </button>
        </header>
        <main>
          <div className="relative isolate overflow-hidden rounded-3xl bg-[#123f39] p-6 text-white sm:p-10">
            <Landscape className="absolute inset-y-0 right-0 -z-10 hidden h-full w-[42%] sm:block" />
            <div className="sm:w-[54%]">
              <p className="text-xs font-bold uppercase tracking-[.2em] text-[#ffdaac]">Student demo</p>
              <h1 className="my-2 font-headline text-4xl font-bold leading-tight sm:text-5xl">Time for a pause.</h1>
              <p className="leading-relaxed text-[#e0efe8]">Use sample details only. Everything here resets on refresh. Messages are scripted and bookings are simulated.</p>
            </div>
          </div>
          <Tabs value={tab} onValueChange={changeSection}>
            <TabsList aria-label="Student activities" className="my-5 grid h-auto grid-cols-2 rounded-3xl bg-[#e7ede5] text-[#315951] sm:grid-cols-4 sm:rounded-full">
              {tabs.map((id, i) => <TabsTrigger key={id} value={id} className="rounded-full py-3 data-[state=active]:bg-white data-[state=active]:text-[#153f38]">
                {['Check-in', 'Journal', 'Booking', 'Community'][i]}
              </TabsTrigger>)}
            </TabsList>
            <TabsContent value="check-in" className="grid gap-5 data-[state=inactive]:hidden md:grid-cols-2">
              <section className={panel}>
                <h2 className={title}>How are you feeling?</h2>
                <p className="mt-2 text-[#506862]">Choose a mood for a journal prompt.</p>
                <div className="my-5 flex flex-wrap gap-2">
                  {moods.map(({name, icon: Icon}) => (
                    <button key={name} className={choice + ' flex items-center gap-2'} aria-pressed={mood === name} onClick={() => setMood(name)}>
                      <Icon size={18} aria-hidden />{name}
                    </button>
                  ))}
                </div>
                <p aria-live="polite" className="mb-5 rounded-2xl bg-[#f9efdc] p-5">{prompt}</p>
                <button onClick={() => changeSection('journal')} className={action}>Open journal →</button>
              </section>
              <section className={panel}>
                <h2 className={title}>Try a conversation</h2>
                <p className="mb-5 mt-2 text-[#506862]">Pick a message to see a sample reply.</p>
                <div className="flex flex-col gap-2">
                  {topics.map(([message], i) => <button key={message} className={choice} aria-pressed={topic === i} onClick={() => setTopic(i)}>{message}</button>)}
                </div>
                <div aria-live="polite">{topic !== null && <p className="mt-4 rounded-2xl bg-[#edf4ed] p-4">{topics[topic][1]}</p>}</div>
              </section>
            </TabsContent>
            <TabsContent value="journal" className={panel}>
              <h2 className={title}>{prompt}</h2>
              <label htmlFor="note" className="mb-2 mt-4 block">Practice note · use fictional text</label>
              <textarea id="note" className="mb-3 w-full rounded-2xl border border-[#bdcfc8] p-4" rows={4} maxLength={1000}
                value={draft} placeholder="I enjoyed working with my lab partner today." onChange={e => setDraft(e.target.value)} />
              <button className={action} disabled={!draft.trim() || draft === note} onClick={() => setNote(draft)}>Save in demo</button>
              <button className="ml-4 underline" onClick={() => { setDraft(''); setNote(''); }}>Clear note</button>
              <p role="status" className="mt-4">{note && (note === draft ? 'Saved until refresh.' : 'Changes pending.')}</p>
            </TabsContent>
            <TabsContent value="booking" className={panel}>
              <h2 className={title}>Choose a sample session</h2>
              <div className="my-5 grid gap-3 sm:grid-cols-3">
                {sessions.map(([name, time, type], i) => (
                  <button key={name} className={choice} aria-pressed={slot === i} onClick={() => setSlot(i)}>
                    <CalendarDays aria-hidden size={20} /><strong className="mt-4 block">{time}</strong>{name}<span className="block text-sm">{type}</span>
                  </button>
                ))}
              </div>
              <p role="status">{slot !== null && <>Demo booking with {sessions[slot][0]} · {sessions[slot][1]}. No request was sent.</>}</p>
              {slot !== null && <button className="mt-3 underline" onClick={() => setSlot(null)}>Cancel demo booking</button>}
            </TabsContent>
            <TabsContent value="community" className={panel}>
              <h2 className={title}>Campus conversations</h2>
              <p className="mb-3 mt-2">Open a sample thread to read a reply.</p>
              {discussions.map(([question, name, answer]) => (
                <details key={question} className="border-t py-4">
                  <summary className="cursor-pointer font-medium">{question}</summary>
                  <p className="mt-3 rounded-2xl bg-[#edf4ed] p-4"><strong>{name}</strong> · {answer}</p>
                </details>
              ))}
            </TabsContent>
          </Tabs>
          <div className="mt-6 flex flex-wrap gap-4 text-sm text-[#48625d]" aria-live="polite">
            {mood && <span><Check className="inline" size={16} /> Feeling {mood.toLowerCase()}</span>}
            {note && <span><BookOpen className="inline" size={16} /> Note saved</span>}
            {slot !== null && <span><CalendarDays className="inline" size={16} /> {sessions[slot][1]}</span>}
          </div>
        </main>
      </div>
    </div>
  );
}
