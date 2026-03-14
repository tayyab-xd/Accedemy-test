'use client';

import { useState, useEffect, useCallback, useRef } from 'react';

export default function TestPage({ testType, testTitle, testIcon }) {
    const [phase, setPhase] = useState('start'); // start, confirm, test, result
    const [questions, setQuestions] = useState([]);
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [answers, setAnswers] = useState({});
    const [timeLeft, setTimeLeft] = useState(30 * 60); // 30 minutes in seconds
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const timerRef = useRef(null);

    const submitTest = useCallback(async () => {
        if (timerRef.current) clearInterval(timerRef.current);
        setLoading(true);

        try {
            const answerPayload = questions.map((q) => ({
                questionId: q._id,
                selectedAnswer: answers[q._id] !== undefined ? answers[q._id] : -1,
            }));

            const res = await fetch('/api/tests/submit', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ testType, answers: answerPayload }),
            });

            const data = await res.json();
            setResult(data.result);
            setPhase('result');
        } catch (error) {
            console.error('Submit error:', error);
            alert('Failed to submit test. Please try again.');
        } finally {
            setLoading(false);
        }
    }, [questions, answers, testType]);

    useEffect(() => {
        if (phase === 'test' && timeLeft > 0) {
            timerRef.current = setInterval(() => {
                setTimeLeft((prev) => {
                    if (prev <= 1) {
                        clearInterval(timerRef.current);
                        submitTest();
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
            return () => clearInterval(timerRef.current);
        }
    }, [phase, submitTest]);

    async function startTest() {
        setLoading(true);
        try {
            const res = await fetch(`/api/tests/questions?type=${testType}`);
            const data = await res.json();
            if (data.questions && data.questions.length > 0) {
                setQuestions(data.questions);
                setAnswers({});
                setCurrentQuestion(0);
                setTimeLeft(30 * 60);
                setPhase('test');
            } else {
                alert('No questions available for this test type. Please contact admin.');
            }
        } catch (error) {
            console.error('Failed to fetch questions:', error);
            alert('Failed to load questions.');
        } finally {
            setLoading(false);
        }
    }

    function formatTime(seconds) {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    }

    function handleAnswer(optionIndex) {
        setAnswers((prev) => ({ ...prev, [questions[currentQuestion]._id]: optionIndex }));
    }

    // START PHASE
    if (phase === 'start') {
        return (
            <div className="animate-fade-in max-w-2xl mx-auto text-center py-16">
                <span className="text-6xl mb-6 block">{testIcon}</span>
                <h1 className="text-3xl font-bold mb-4">{testTitle}</h1>
                <p className="text-navy-400 mb-8">
                    Test your skills with 30 MCQ questions. You have 30 minutes to complete the test.
                </p>
                <button onClick={() => setPhase('confirm')} className="btn-primary text-lg px-10 py-4">
                    🎯 Start Test
                </button>
            </div>
        );
    }

    // CONFIRMATION MODAL
    if (phase === 'confirm') {
        return (
            <div className="animate-fade-in max-w-lg mx-auto py-10">
                <div className="card text-center">
                    <span className="text-5xl mb-4 block">{testIcon}</span>
                    <h2 className="text-2xl font-bold mb-4">Ready to Begin?</h2>
                    <p className="text-navy-300 mb-6">
                        You are about to start the <span className="text-gold-400 font-semibold">{testTitle}</span>.
                    </p>

                    <div className="bg-navy-800/50 rounded-xl p-5 mb-6 text-left space-y-3">
                        <div className="flex justify-between text-sm">
                            <span className="text-navy-400">Total Questions:</span>
                            <span className="font-semibold text-white">30</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-navy-400">Total Time:</span>
                            <span className="font-semibold text-white">30 Minutes</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-navy-400">Format:</span>
                            <span className="font-semibold text-white">Multiple Choice</span>
                        </div>
                    </div>

                    <div className="bg-gold-500/10 border border-gold-500/20 rounded-xl p-4 mb-6">
                        <p className="text-gold-400 text-sm">
                            ⚠️ Once the test starts, the timer cannot be paused. Each question has one correct answer.
                        </p>
                    </div>

                    <div className="flex gap-3">
                        <button onClick={() => setPhase('start')} className="btn-secondary flex-1">
                            Cancel
                        </button>
                        <button onClick={startTest} disabled={loading} className="btn-primary flex-1">
                            {loading ? 'Loading...' : '🚀 Start Test'}
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    // TEST PHASE
    if (phase === 'test' && questions.length > 0) {
        const question = questions[currentQuestion];
        const isTimeLow = timeLeft < 300; // less than 5 minutes

        return (
            <div className="animate-fade-in max-w-3xl mx-auto">
                {/* Timer & Progress Bar */}
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                        <span className="text-navy-400 text-sm font-medium">Question</span>
                        <span className="bg-navy-800 px-3 py-1 rounded-lg text-gold-400 font-bold">
                            {currentQuestion + 1} / {questions.length}
                        </span>
                    </div>
                    <div className={`flex items-center gap-2 px-4 py-2 rounded-xl font-mono font-bold text-lg ${isTimeLow ? 'bg-red-500/20 text-red-400 animate-pulse' : 'bg-navy-800 text-gold-400'
                        }`}>
                        ⏱️ {formatTime(timeLeft)}
                    </div>
                </div>

                {/* Progress bar */}
                <div className="w-full bg-navy-800 rounded-full h-2 mb-8">
                    <div
                        className="bg-gradient-to-r from-gold-400 to-gold-600 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                    ></div>
                </div>

                {/* Question Card */}
                <div className="card mb-6">
                    <h2 className="text-xl font-semibold mb-6 leading-relaxed">{question.text}</h2>

                    <div className="space-y-3">
                        {question.options.map((option, index) => {
                            const isSelected = answers[question._id] === index;
                            return (
                                <button
                                    key={index}
                                    onClick={() => handleAnswer(index)}
                                    className={`w-full text-left px-5 py-4 rounded-xl border transition-all duration-200 flex items-center gap-4 ${isSelected
                                            ? 'bg-gold-500/15 border-gold-500/40 text-gold-300'
                                            : 'bg-navy-800/30 border-navy-700/30 text-navy-200 hover:border-navy-500 hover:bg-navy-800/50'
                                        }`}
                                >
                                    <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold shrink-0 ${isSelected
                                            ? 'bg-gold-500 text-navy-950'
                                            : 'bg-navy-700/50 text-navy-300'
                                        }`}>
                                        {String.fromCharCode(65 + index)}
                                    </span>
                                    <span>{option}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Navigation */}
                <div className="flex items-center justify-between">
                    <button
                        onClick={() => setCurrentQuestion((prev) => Math.max(0, prev - 1))}
                        disabled={currentQuestion === 0}
                        className="btn-secondary disabled:opacity-30"
                    >
                        ← Previous
                    </button>

                    <div className="flex gap-2">
                        {/* Question dots */}
                        <div className="hidden md:flex gap-1 items-center">
                            {questions.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setCurrentQuestion(i)}
                                    className={`w-3 h-3 rounded-full transition-all ${i === currentQuestion
                                            ? 'bg-gold-400 scale-125'
                                            : answers[questions[i]._id] !== undefined
                                                ? 'bg-gold-400/40'
                                                : 'bg-navy-700'
                                        }`}
                                    title={`Question ${i + 1}`}
                                ></button>
                            ))}
                        </div>
                    </div>

                    {currentQuestion === questions.length - 1 ? (
                        <button onClick={submitTest} disabled={loading} className="btn-primary">
                            {loading ? 'Submitting...' : '✅ Submit Test'}
                        </button>
                    ) : (
                        <button
                            onClick={() => setCurrentQuestion((prev) => Math.min(questions.length - 1, prev + 1))}
                            className="btn-primary"
                        >
                            Next →
                        </button>
                    )}
                </div>
            </div>
        );
    }

    // RESULT PHASE
    if (phase === 'result' && result) {
        const isPassing = result.percentage >= 50;

        return (
            <div className="animate-fade-in max-w-2xl mx-auto text-center py-10">
                <span className="text-6xl mb-4 block">{isPassing ? '🎉' : '📚'}</span>
                <h1 className="text-3xl font-bold mb-2">
                    {isPassing ? 'Congratulations!' : 'Keep Practicing!'}
                </h1>
                <p className="text-navy-400 mb-8">
                    {isPassing
                        ? `You passed the ${testTitle} with a great score!`
                        : `You can improve your ${testTitle} score with more practice.`}
                </p>

                <div className="card mb-8">
                    {/* Score Circle */}
                    <div className="flex justify-center mb-8">
                        <div className={`w-36 h-36 rounded-full border-4 flex flex-col items-center justify-center ${isPassing ? 'border-green-500 shadow-lg shadow-green-500/20' : 'border-orange-500 shadow-lg shadow-orange-500/20'
                            }`}>
                            <span className="text-4xl font-bold gradient-text">{result.percentage}%</span>
                            <span className="text-navy-400 text-sm">Score</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                        <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-4">
                            <div className="text-2xl font-bold text-green-400">{result.correctAnswers}</div>
                            <div className="text-xs text-green-400/70">Correct</div>
                        </div>
                        <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4">
                            <div className="text-2xl font-bold text-red-400">{result.wrongAnswers}</div>
                            <div className="text-xs text-red-400/70">Wrong</div>
                        </div>
                        <div className="bg-navy-700/30 border border-navy-600/30 rounded-xl p-4">
                            <div className="text-2xl font-bold text-navy-200">{result.totalQuestions}</div>
                            <div className="text-xs text-navy-400">Total</div>
                        </div>
                    </div>
                </div>

                <div className="flex gap-4 justify-center">
                    <button
                        onClick={() => {
                            setPhase('start');
                            setResult(null);
                            setAnswers({});
                            setQuestions([]);
                        }}
                        className="btn-secondary"
                    >
                        ← Back
                    </button>
                    <button
                        onClick={() => {
                            setPhase('confirm');
                            setResult(null);
                            setAnswers({});
                            setQuestions([]);
                        }}
                        className="btn-primary"
                    >
                        🔄 Try Again
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="flex items-center justify-center py-20">
            <div className="w-10 h-10 border-4 border-navy-700 border-t-gold-400 rounded-full animate-spin"></div>
        </div>
    );
}
