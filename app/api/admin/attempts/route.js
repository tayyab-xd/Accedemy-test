import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import TestAttempt from '@/models/TestAttempt';
import User from '@/models/User';
import { requireAdmin } from '@/lib/auth';

export async function GET() {
    try {
        const admin = await requireAdmin();
        if (!admin) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
        }

        await dbConnect();

        const attempts = await TestAttempt.find()
            .sort({ createdAt: -1 })
            .lean();

        // Get user details for each attempt
        const userIds = [...new Set(attempts.map(a => a.userId.toString()))];
        const users = await User.find({ _id: { $in: userIds } }).select('name email').lean();
        const userMap = {};
        users.forEach(u => { userMap[u._id.toString()] = u; });

        const attemptsWithUser = attempts.map(a => ({
            ...a,
            userName: userMap[a.userId.toString()]?.name || 'Unknown',
            userEmail: userMap[a.userId.toString()]?.email || 'Unknown',
        }));

        return NextResponse.json({ attempts: attemptsWithUser });
    } catch (error) {
        console.error('Admin attempts error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
