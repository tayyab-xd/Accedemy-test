import mongoose from 'mongoose';

const QuestionSchema = new mongoose.Schema({
    type: {
        type: String,
        enum: ['verbal', 'academic'],
        required: [true, 'Please specify question type'],
    },
    subject: {
        type: String,
        default: '',
    },
    text: {
        type: String,
        required: [true, 'Please provide question text'],
    },
    options: {
        type: [String],
        validate: {
            validator: function (v) {
                return v.length === 4;
            },
            message: 'A question must have exactly 4 options',
        },
        required: true,
    },
    correctAnswer: {
        type: Number,
        required: [true, 'Please specify the correct answer index'],
        min: 0,
        max: 3,
    },
}, {
    timestamps: true,
});

export default mongoose.models.Question || mongoose.model('Question', QuestionSchema);
