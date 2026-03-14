import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import TestAttempt from '@/models/TestAttempt';
import { requireAuth } from '@/lib/auth';

export async function GET() {
    try {
        const authUser = await requireAuth();
        if (!authUser) {
            return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
        }

        await dbConnect();

        const user = await User.findById(authUser.userId).select('-password');
        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        const attempts = await TestAttempt.find({ userId: authUser.userId })
            .sort({ createdAt: -1 });

        const testsAttempted = attempts.length;
        const avgScore = testsAttempted > 0
            ? Math.round(attempts.reduce((sum, a) => sum + (a.score / a.totalQuestions) * 100, 0) / testsAttempted)
            : 0;
        const lastAttempt = attempts.length > 0 ? attempts[0] : null;

        return NextResponse.json({
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                createdAt: user.createdAt,
            },
            stats: {
                testsAttempted,
                avgScore,
                lastAttempt: lastAttempt ? {
                    testType: lastAttempt.testType,
                    score: lastAttempt.score,
                    totalQuestions: lastAttempt.totalQuestions,
                    date: lastAttempt.createdAt,
                } : null,
            },
        });
    } catch (error) {
        console.error('Profile error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
