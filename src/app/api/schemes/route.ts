import { NextResponse } from 'next/server';
import { recommendSchemes } from '@/utils/gemini';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { age, state, annualIncome, occupation, category, specialStatus } = body;

    if (!age || !state || !annualIncome || !occupation || !category) {
      return NextResponse.json({ error: 'Missing required profile fields' }, { status: 400 });
    }

    const profile = {
      age: Number(age),
      state,
      annualIncome: Number(annualIncome),
      occupation,
      category,
      specialStatus: specialStatus || undefined,
    };

    const recommendations = await recommendSchemes(profile, null);

    return NextResponse.json(recommendations);
  } catch (error: any) {
    console.error('Error in schemes API route:', error);
    return NextResponse.json({ error: error.message || 'Failed to generate scheme recommendations' }, { status: 500 });
  }
}
