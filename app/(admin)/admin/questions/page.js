'use client';

import { useState, useEffect } from 'react';

export default function AdminQuestionsPage() {
    const [questions, setQuestions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingQuestion, setEditingQuestion] = useState(null);
    const [filter, setFilter] = useState('all');
    const [form, setForm] = useState({
        type: 'verbal',
        subject: '',
        text: '',
        options: ['', '', '', ''],
        correctAnswer: 0,
    });

    useEffect(() => {
        fetchQuestions();
    }, []);

    async function fetchQuestions() {
        try {
            const res = await fetch('/api/admin/questions');
            const data = await res.json();
            setQuestions(data.questions || []);
        } catch (error) {
            console.error('Failed to fetch questions:', error);
        } finally {
            setLoading(false);
        }
    }

    function resetForm() {
        setForm({ type: 'verbal', subject: '', text: '', options: ['', '', '', ''], correctAnswer: 0 });
        setEditingQuestion(null);
    }

    function openAddModal() {
        resetForm();
        setShowModal(true);
    }

    function openEditModal(question) {
        setEditingQuestion(question);
        setForm({
            type: question.type,
            subject: question.subject || '',
            text: question.text,
            options: [...question.options],
            correctAnswer: question.correctAnswer,
        });
        setShowModal(true);
    }

    async function handleSubmit(e) {
        e.preventDefault();
        try {
            if (editingQuestion) {
                await fetch(`/api/admin/questions/${editingQuestion._id}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(form),
                });
            } else {
                await fetch('/api/admin/questions', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(form),
                });
            }
            setShowModal(false);
            resetForm();
            fetchQuestions();
        } catch (error) {
            console.error('Failed to save question:', error);
            alert('Failed to save question.');
        }
    }

    async function handleDelete(id) {
        if (!confirm('Are you sure you want to delete this question?')) return;
        try {
            await fetch(`/api/admin/questions/${id}`, { method: 'DELETE' });
            fetchQuestions();
        } catch (error) {
            console.error('Failed to delete question:', error);
        }
    }

    function updateOption(index, value) {
        const newOptions = [...form.options];
        newOptions[index] = value;
        setForm({ ...form, options: newOptions });
    }

    const filteredQuestions = filter === 'all' ? questions : questions.filter(q => q.type === filter);

    if (loading) {
        return (
            <div className="flex items-center justify-center py-20">
                <div className="w-10 h-10 border-4 border-navy-700 border-t-red-400 rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="animate-fade-in max-w-5xl">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold"><span className="text-red-400">Question</span> Management</h1>
                    <p className="text-navy-400 mt-1">{questions.length} total questions</p>
                </div>
                <button onClick={openAddModal} className="btn-primary">
                    ➕ Add Question
                </button>
            </div>

            {/* Filters */}
            <div className="flex gap-2 mb-6">
                {['all', 'verbal', 'academic'].map((f) => (
                    <button
                        key={f}
                        onClick={() => setFilter(f)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${filter === f
                                ? 'bg-gold-500/20 text-gold-400 border border-gold-500/30'
                                : 'bg-navy-800/50 text-navy-400 border border-navy-700/30 hover:text-white'
                            }`}
                    >
                        {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)} ({f === 'all' ? questions.length : questions.filter(q => q.type === f).length})
                    </button>
                ))}
            </div>

            {/* Questions List */}
            {filteredQuestions.length === 0 ? (
                <div className="card text-center py-12">
                    <span className="text-4xl mb-3 block">📋</span>
                    <p className="text-navy-400">No questions found. Add your first question!</p>
                </div>
            ) : (
                <div className="space-y-3">
                    {filteredQuestions.map((q, i) => (
                        <div key={q._id} className="card hover:border-navy-600 transition-colors">
                            <div className="flex items-start justify-between gap-4">
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className="text-xs font-semibold px-2 py-1 rounded-md bg-navy-800 text-navy-300">
                                            #{i + 1}
                                        </span>
                                        <span className={`text-xs font-semibold px-2 py-1 rounded-md ${q.type === 'verbal'
                                                ? 'bg-purple-500/15 text-purple-400'
                                                : 'bg-teal-500/15 text-teal-400'
                                            }`}>
                                            {q.type}
                                        </span>
                                        {q.subject && (
                                            <span className="text-xs font-semibold px-2 py-1 rounded-md bg-navy-700/50 text-navy-300">
                                                {q.subject}
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-white font-medium mb-2">{q.text}</p>
                                    <div className="grid grid-cols-2 gap-2">
                                        {q.options.map((opt, oi) => (
                                            <div key={oi} className={`text-xs px-3 py-2 rounded-lg ${oi === q.correctAnswer
                                                    ? 'bg-green-500/15 text-green-400 border border-green-500/20'
                                                    : 'bg-navy-800/50 text-navy-400'
                                                }`}>
                                                <span className="font-bold mr-1">{String.fromCharCode(65 + oi)}.</span> {opt}
                                                {oi === q.correctAnswer && ' ✓'}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="flex gap-2 shrink-0">
                                    <button onClick={() => openEditModal(q)} className="btn-secondary text-sm px-3 py-1.5">
                                        ✏️
                                    </button>
                                    <button onClick={() => handleDelete(q._id)} className="btn-danger text-sm px-3 py-1.5">
                                        🗑️
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Add/Edit Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
                    <div className="card w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                        <h2 className="text-xl font-bold mb-6">
                            {editingQuestion ? '✏️ Edit Question' : '➕ Add New Question'}
                        </h2>
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-navy-300 mb-2">Type</label>
                                    <select
                                        value={form.type}
                                        onChange={(e) => setForm({ ...form, type: e.target.value })}
                                        className="input-field"
                                    >
                                        <option value="verbal">Verbal</option>
                                        <option value="academic">Academic</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-navy-300 mb-2">Subject (optional)</label>
                                    <input
                                        type="text"
                                        value={form.subject}
                                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                                        className="input-field"
                                        placeholder="e.g., Mathematics, English"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-navy-300 mb-2">Question Text</label>
                                <textarea
                                    value={form.text}
                                    onChange={(e) => setForm({ ...form, text: e.target.value })}
                                    className="input-field min-h-[100px]"
                                    placeholder="Enter the question..."
                                    required
                                />
                            </div>

                            {form.options.map((opt, i) => (
                                <div key={i}>
                                    <label className="block text-sm font-medium text-navy-300 mb-2">
                                        Option {String.fromCharCode(65 + i)}
                                        {form.correctAnswer === i && (
                                            <span className="text-green-400 ml-2">✓ Correct</span>
                                        )}
                                    </label>
                                    <div className="flex gap-2">
                                        <input
                                            type="text"
                                            value={opt}
                                            onChange={(e) => updateOption(i, e.target.value)}
                                            className="input-field flex-1"
                                            placeholder={`Option ${String.fromCharCode(65 + i)}`}
                                            required
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setForm({ ...form, correctAnswer: i })}
                                            className={`px-3 py-2 rounded-xl text-sm font-medium transition-all ${form.correctAnswer === i
                                                    ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                                                    : 'bg-navy-800/50 text-navy-400 border border-navy-700/30 hover:text-white'
                                                }`}
                                        >
                                            {form.correctAnswer === i ? '✓ Correct' : 'Set Correct'}
                                        </button>
                                    </div>
                                </div>
                            ))}

                            <div className="flex gap-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => { setShowModal(false); resetForm(); }}
                                    className="btn-secondary flex-1"
                                >
                                    Cancel
                                </button>
                                <button type="submit" className="btn-primary flex-1">
                                    {editingQuestion ? 'Update Question' : 'Add Question'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
