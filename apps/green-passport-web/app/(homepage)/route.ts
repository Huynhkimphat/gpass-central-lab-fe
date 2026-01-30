import { Route } from 'next';
import { redirect } from 'next/navigation';

export async function GET() {
  redirect(`/shared` as Route);
}
