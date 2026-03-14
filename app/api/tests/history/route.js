import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import TestAttempt from '@/models/TestAttempt';
import { requireAuth } from '@/lib/auth';

export async function GET() {
    try {
        const authUser = await requireAuth();
        if (!authUser) {
            return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
        }

        await dbConnect();

        const attempts = await TestAttempt.find({ userId: authUser.userId })
            .sort({ createdAt: -1 })
            .lean();

        return NextResponse.json({ attempts });
    } catch (error) {
        console.error('History fetch error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
