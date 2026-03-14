import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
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

        const users = await User.find({ role: 'user' }).select('-password').sort({ createdAt: -1 }).lean();

        const usersWithStats = await Promise.all(
            users.map(async (user) => {
                const attempts = await TestAttempt.find({ userId: user._id });
                const testsAttempted = attempts.length;
                const avgScore = testsAttempted > 0
                    ? Math.round(attempts.reduce((sum, a) => sum + (a.score / a.totalQuestions) * 100, 0) / testsAttempted)
                    : 0;

                return {
                    ...user,
                    testsAttempted,
                    avgScore,
                };
            })
        );

        return NextResponse.json({ users: usersWithStats });
    } catch (error) {
        console.error('Admin users error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
