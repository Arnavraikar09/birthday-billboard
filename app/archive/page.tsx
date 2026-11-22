import { redirect } from 'next/navigation';

export default function ArchivePage() {
  // 1 Date = 1 Exclusive Beta. Wall of Fame removed as requested.
  redirect('/');
}
