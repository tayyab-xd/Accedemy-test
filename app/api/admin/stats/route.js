import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Question from '@/models/Question';
import User from '@/models/User';
import TestAttempt from '@/models/TestAttempt';
import { requireAdmin } from '@/lib/auth';

export async function GET() {
    try {
        const admin = await requireAdmin();
        if (!admin) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
        }

        await dbConnect();

        const [totalUsers, totalQuestions, totalAttempts, verbalQuestions, academicQuestions] = await Promise.all([
            User.countDocuments({ role: 'user' }),
            Question.countDocuments(),
            TestAttempt.countDocuments(),
            Question.countDocuments({ type: 'verbal' }),
            Question.countDocuments({ type: 'academic' }),
        ]);

        return NextResponse.json({
            stats: {
                totalUsers,
                totalQuestions,
                totalAttempts,
                verbalQuestions,
                academicQuestions,
            },
        });
    } catch (error) {
        console.error('Admin stats error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
