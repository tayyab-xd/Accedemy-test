import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Question from '@/models/Question';
import { requireAuth } from '@/lib/auth';

export async function GET(request) {
    try {
        const authUser = await requireAuth();
        if (!authUser) {
            return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
        }

        await dbConnect();

        const { searchParams } = new URL(request.url);
        const type = searchParams.get('type');

        if (!type || !['verbal', 'academic'].includes(type)) {
            return NextResponse.json({ error: 'Invalid test type' }, { status: 400 });
        }

        // Get 30 random questions of the specified type
        const questions = await Question.aggregate([
            { $match: { type } },
            { $sample: { size: 30 } },
            { $project: { correctAnswer: 0 } }, // Don't send correct answers to client
        ]);

        return NextResponse.json({ questions });
    } catch (error) {
        console.error('Questions fetch error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
