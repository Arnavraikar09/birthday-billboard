import { redirect } from 'next/navigation';

export default function ArchivePage() {
  // Wall of Fame removed as requested. Redirect to homepage billboard.
  redirect('/');
}
