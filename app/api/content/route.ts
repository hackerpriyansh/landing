import { NextResponse } from 'next/server';
import { getTestimonials, getPressArticles } from '@/lib/data';

export async function GET() {
  const testimonials = await getTestimonials();
  const articles = await getPressArticles();

  return NextResponse.json({
    testimonials,
    articles,
  });
}

export async function POST(request: Request) {
  const body = await request.json();
  const { type, data } = body;

  // In a real app, logic to save to database here...
  return NextResponse.json({ success: true, message: `${type} added` });
}
