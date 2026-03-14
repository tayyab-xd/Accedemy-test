import mongoose from 'mongoose';

const TestAttemptSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    testType: {
        type: String,
        enum: ['verbal', 'academic'],
        required: true,
    },
    score: {
        type: Number,
        required: true,
    },
    totalQuestions: {
        type: Number,
        required: true,
    },
    answers: [{
        questionId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Question',
        },
        selectedAnswer: Number,
        correctAnswer: Number,
        isCorrect: Boolean,
    }],
}, {
    timestamps: true,
});

export default mongoose.models.TestAttempt || mongoose.model('TestAttempt', TestAttemptSchema);
