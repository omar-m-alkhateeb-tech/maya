import { seed } from '@/scripts/seed.mjs';
export async function GET() {
  if (
    process.env.NODE_ENV !== 'development' ||
    process.env.COURSE_DB_DEMO !== '1' ||
    !['localhost', '127.0.0.1'].includes(
      new URL(process.env.DATABASE_URL || 'https://invalid.example').hostname,
    )
  )
    return new Response(null, { status: 404 });
  await seed();
  return Response.json({ message: 'Database seeded successfully' });
}
