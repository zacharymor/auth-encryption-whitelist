import { redirect } from 'next/navigation';

export default function Home() {
  // Redirect to dashboard - all users must be authenticated
  redirect('/dashboard');
}
