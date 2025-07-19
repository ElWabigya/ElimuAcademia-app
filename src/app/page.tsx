import { redirect } from 'next/navigation';
import { getAuthenticatedUser } from '@/lib/firebase-admin';
import DashboardPage from './dashboard/page';

export default async function Home() {
  const user = await getAuthenticatedUser();

  if (!user) {
    redirect('/login');
  }

  return <DashboardPage />;
}
