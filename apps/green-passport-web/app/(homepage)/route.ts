import { Route } from 'next';
import { redirect } from 'next/navigation';

export async function GET() {
  redirect(`/home` as Route);
}
