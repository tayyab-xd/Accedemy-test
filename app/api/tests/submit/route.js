import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Question from '@/models/Question';
import TestAttempt from '@/models/TestAttempt';
import { requireAuth } from '@/lib/auth';

export async function POST(request) {
    try {
        const authUser = await requireAuth();
        if (!authUser) {
            return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
        }

        await dbConnect();

        const { testType, answers } = await request.json();
        // answers: [{ questionId, selectedAnswer }]

        if (!testType || !answers || !Array.isArray(answers)) {
            return NextResponse.json({ error: 'Invalid submission' }, { status: 400 });
        }

        const questionIds = answers.map(a => a.questionId);
        const questions = await Question.find({ _id: { $in: questionIds } });

        const questionMap = {};
        questions.forEach(q => {
            questionMap[q._id.toString()] = q;
        });

        let score = 0;
        const processedAnswers = answers.map(a => {
            const question = questionMap[a.questionId];
            const isCorrect = question && a.selectedAnswer === question.correctAnswer;
            if (isCorrect) score++;

            return {
                questionId: a.questionId,
                selectedAnswer: a.selectedAnswer,
                correctAnswer: question ? question.correctAnswer : -1,
                isCorrect: !!isCorrect,
            };
        });

        const attempt = await TestAttempt.create({
            userId: authUser.userId,
            testType,
            score,
            totalQuestions: answers.length,
            answers: processedAnswers,
        });

        return NextResponse.json({
            result: {
                id: attempt._id,
                score,
                totalQuestions: answers.length,
                correctAnswers: score,
                wrongAnswers: answers.length - score,
                percentage: Math.round((score / answers.length) * 100),
                answers: processedAnswers,
            },
        });
    } catch (error) {
        console.error('Submit test error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
