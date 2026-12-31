import type { ReactNode } from 'react';

export const metadata = {
  title: 'Student check-in demo | hearMeOut',
  description: 'Try a mood check-in, write a fictional note and explore sample session times. No account needed.',
};
export default function DemoLayout({children}: {children: ReactNode}) {
  return children;
}
