import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Sparkles, HeartPulse, MessageCircle, ArrowLeft, CalendarClock, NotebookPen, Users, ShieldCheck, BrainCircuit } from 'lucide-react';

const resources = [
  {
    title: '5-minute Reset Breath',
    type: 'audio',
    description: 'A quick guided breath to reduce stress before class.',
  },
  {
    title: 'Weekly Reflection Prompt',
    type: 'journal',
    description: 'What gave you energy this week, and what drained it?',
  },
  {
    title: 'Anxiety Grounding Card',
    type: 'exercise',
    description: 'Use the 5-4-3-2-1 grounding flow when overwhelmed.',
  },
];

const appointments = [
  { counsellor: 'Dr. Meera Shah', slot: 'Tue, 4:00 PM', format: 'Video Session', status: 'Suggested' },
  { counsellor: 'Aman Rao', slot: 'Thu, 11:30 AM', format: 'Peer Volunteer', status: 'Backup' },
  { counsellor: 'Dr. Neha Iyer', slot: 'Fri, 2:15 PM', format: 'In Person', status: 'Open' },
];

const forumPosts = [
  {
    title: 'How do you reset after a rough week?',
    author: 'CalmFox27',
    replies: 14,
    badge: 'Peer Support',
  },
  {
    title: 'Anyone balancing placements and burnout?',
    author: 'SunnyPanda08',
    replies: 9,
    badge: 'Student Life',
  },
  {
    title: 'Volunteer Q&A: sleep habits before exams',
    author: 'WiseLion42',
    replies: 6,
    badge: 'Ask a Volunteer',
  },
];

export default function DemoPage() {
  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#f8fafc_0%,#eefcf7_45%,#ffffff_100%)] py-10">
      <section className="container mx-auto px-4">
        <Button asChild variant="ghost" className="mb-6">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to landing
          </Link>
        </Button>

        <div className="mb-8 grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="rounded-3xl border border-teal-100 bg-white/90 p-8 shadow-sm backdrop-blur">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="bg-teal-700 text-white hover:bg-teal-700">Frontend-only demo</Badge>
              <Badge variant="outline">No Firebase required</Badge>
            </div>
            <h1 className="mt-4 font-headline text-4xl leading-tight text-slate-900 md:text-5xl">
              Present the product like a working platform, even without backend services.
            </h1>
            <p className="mt-4 max-w-2xl text-base text-slate-600">
              This route shows realistic product flows for chat support, check-ins, journaling, booking, and forums using static frontend data.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild>
                <Link href="/auth">Open App Entry</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/">Back to Landing</Link>
              </Button>
            </div>
          </div>

          <Card className="rounded-3xl border-slate-200 bg-slate-900 text-white shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-2xl">
                <HeartPulse className="h-5 w-5 text-emerald-300" />
                Wellness Snapshot
              </CardTitle>
              <CardDescription className="text-slate-300">
                Mock metrics shown in the demo environment.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span>Stress load</span>
                  <span>62%</span>
                </div>
                <Progress value={62} className="h-2 bg-slate-700" />
              </div>
              <div>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span>Sleep consistency</span>
                  <span>74%</span>
                </div>
                <Progress value={74} className="h-2 bg-slate-700" />
              </div>
              <div>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span>Support engagement</span>
                  <span>81%</span>
                </div>
                <Progress value={81} className="h-2 bg-slate-700" />
              </div>
              <div className="rounded-2xl bg-white/10 p-4 text-sm text-slate-200">
                Suggestion: schedule one short check-in session and complete a 5-minute grounding exercise.
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="ai" className="space-y-6">
          <TabsList className="grid h-auto w-full grid-cols-2 gap-2 rounded-2xl bg-white p-2 shadow-sm md:grid-cols-4">
            <TabsTrigger value="ai">AI & Mood</TabsTrigger>
            <TabsTrigger value="journal">Journal</TabsTrigger>
            <TabsTrigger value="booking">Booking</TabsTrigger>
            <TabsTrigger value="community">Community</TabsTrigger>
          </TabsList>

          <TabsContent value="ai">
            <div className="grid gap-6 lg:grid-cols-3">
              <Card className="lg:col-span-2 rounded-2xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-2xl">
                    <MessageCircle className="h-5 w-5 text-teal-700" />
                    AI Companion Demo
                  </CardTitle>
                  <CardDescription>
                    Preview the conversation flow without connecting to live APIs.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="rounded-lg bg-white p-4 shadow-sm">
                    <p className="text-sm text-muted-foreground">You</p>
                    <p className="mt-1 text-sm">I feel overwhelmed before exams.</p>
                  </div>
                  <div className="rounded-lg bg-teal-50 p-4 shadow-sm">
                    <p className="text-sm text-muted-foreground">hearMeout AI</p>
                    <p className="mt-1 text-sm">
                      You are not alone. Let us pause for one minute: inhale for 4, hold for 4, exhale for 6. Want a study-day coping plan next?
                    </p>
                  </div>
                  <div className="rounded-lg bg-amber-50 p-4 shadow-sm">
                    <p className="text-sm text-muted-foreground">Suggested next step</p>
                    <p className="mt-1 text-sm">Try a 5-minute reset audio, then check your mood again in the evening.</p>
                  </div>
                  <Textarea placeholder="Type a message in the real app..." disabled />
                </CardContent>
              </Card>

              <Card className="rounded-2xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <BrainCircuit className="h-5 w-5 text-indigo-600" />
                    Mood Check-in
                  </CardTitle>
                  <CardDescription>Sample daily check-in UI</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Input value="Today I feel: hopeful but tired" readOnly />
                  <div className="flex flex-wrap gap-2">
                    <Badge>Calm</Badge>
                    <Badge variant="secondary">Tired</Badge>
                    <Badge variant="outline">Focused</Badge>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
                    Pattern detected: stress spikes before deadlines, but grounding exercises improve recovery time.
                  </div>
                  <Button className="w-full" disabled>
                    Save Check-in
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="journal">
            <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
              <Card className="rounded-2xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-2xl">
                    <NotebookPen className="h-5 w-5 text-emerald-700" />
                    Private Journal Preview
                  </CardTitle>
                  <CardDescription>
                    Simulated journal flow with prompts and guided reflection.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="rounded-xl border bg-white p-4">
                    <p className="text-sm font-medium text-slate-800">Prompt of the day</p>
                    <p className="mt-2 text-sm text-slate-600">
                      What pressure are you carrying today, and what would make it feel 10% lighter?
                    </p>
                  </div>
                  <Textarea
                    value="I am trying to stay on top of coursework, but I keep feeling like I am always behind. A lighter version of today would include one small win and a proper break without guilt."
                    readOnly
                    className="min-h-40 resize-none bg-white"
                  />
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">Reflection</Badge>
                    <Badge variant="secondary">Study stress</Badge>
                    <Badge>Evening entry</Badge>
                  </div>
                </CardContent>
              </Card>

              <Card className="rounded-2xl">
                <CardHeader>
                  <CardTitle>Suggested Resources</CardTitle>
                  <CardDescription>Example recommendations based on the journal tone.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {resources.map((resource) => (
                    <div key={resource.title} className="rounded-xl border bg-slate-50 p-4">
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-sm font-medium text-slate-800">{resource.title}</p>
                        <Badge variant="outline" className="capitalize">{resource.type}</Badge>
                      </div>
                      <p className="mt-2 text-sm text-slate-600">{resource.description}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="booking">
            <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
              <Card className="rounded-2xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-2xl">
                    <CalendarClock className="h-5 w-5 text-sky-700" />
                    Counsellor Booking Demo
                  </CardTitle>
                  <CardDescription>
                    Mock availability and suggested support options.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Support Person</TableHead>
                        <TableHead>Slot</TableHead>
                        <TableHead>Format</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {appointments.map((appointment) => (
                        <TableRow key={`${appointment.counsellor}-${appointment.slot}`}>
                          <TableCell className="font-medium">{appointment.counsellor}</TableCell>
                          <TableCell>{appointment.slot}</TableCell>
                          <TableCell>{appointment.format}</TableCell>
                          <TableCell>
                            <Badge variant={appointment.status === 'Suggested' ? 'default' : 'outline'}>
                              {appointment.status}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              <Card className="rounded-2xl">
                <CardHeader>
                  <CardTitle>Support Request</CardTitle>
                  <CardDescription>Example form state for a booking request.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Input value="Reason: academic stress and sleep disruption" readOnly />
                  <Input value="Preferred format: video session" readOnly />
                  <div className="rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
                    Medical summary sharing: enabled for this sample flow.
                  </div>
                  <Button className="w-full" disabled>
                    Request Appointment
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="community">
            <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
              <Card className="rounded-2xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-2xl">
                    <Users className="h-5 w-5 text-violet-700" />
                    Anonymous Forum Preview
                  </CardTitle>
                  <CardDescription>
                    Sample discussions shown without any live data source.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {forumPosts.map((post) => (
                    <div key={post.title} className="rounded-xl border bg-white p-4 shadow-sm">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <p className="font-medium text-slate-900">{post.title}</p>
                        <Badge variant="secondary">{post.badge}</Badge>
                      </div>
                      <p className="mt-2 text-sm text-slate-600">Posted by {post.author}</p>
                      <p className="mt-1 text-sm text-slate-500">{post.replies} replies</p>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="rounded-2xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <ShieldCheck className="h-5 w-5 text-emerald-700" />
                    Safety Layer
                  </CardTitle>
                  <CardDescription>Moderation and anonymity principles shown in the demo.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 text-sm text-slate-600">
                  <div className="rounded-xl bg-emerald-50 p-4">Anonymous display names instead of real identities.</div>
                  <div className="rounded-xl bg-sky-50 p-4">Volunteer and counsellor response flows can be separated by tag.</div>
                  <div className="rounded-xl bg-amber-50 p-4">Flagging and moderation queues can be added later without changing the public demo route.</div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        <div className="mt-8 rounded-2xl border bg-white p-5 shadow-sm">
          <p className="flex items-center gap-2 text-sm font-medium text-slate-700">
            <Sparkles className="h-4 w-4 text-amber-500" />
            Want full functionality?
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            This demo is intentionally frontend-only. You can deploy it immediately on Vercel, and later layer in Firebase or AI services when you want the real app flows.
          </p>
        </div>
      </section>
    </main>
  );
}
