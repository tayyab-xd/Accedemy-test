import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Question from '@/models/Question';
import { requireAdmin } from '@/lib/auth';

export async function GET() {
    try {
        const admin = await requireAdmin();
        if (!admin) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
        }

        await dbConnect();
        const questions = await Question.find().sort({ createdAt: -1 }).lean();
        return NextResponse.json({ questions });
    } catch (error) {
        console.error('Admin questions error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

export async function POST(request) {
    try {
        const admin = await requireAdmin();
        if (!admin) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
        }

        await dbConnect();
        const { type, subject, text, options, correctAnswer } = await request.json();

        if (!type || !text || !options || correctAnswer === undefined) {
            return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
        }

        const question = await Question.create({ type, subject, text, options, correctAnswer });
        return NextResponse.json({ question }, { status: 201 });
    } catch (error) {
        console.error('Create question error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
