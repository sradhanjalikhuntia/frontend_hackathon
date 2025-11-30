import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, ExternalLink } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';

const PeerReview = () => {
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        navigate('/student');
    };

    return (
        <div className="space-y-6">
            <Button variant="ghost" onClick={() => navigate(-1)} className="pl-0">
                <ArrowLeft size={20} />
                Back to Dashboard
            </Button>

            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-slate-900">Peer Review</h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <Card>
                        <h2 className="text-xl font-bold text-slate-900 mb-4">Evaluation</h2>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {[1, 2, 3].map((criteria) => (
                                <div key={criteria} className="space-y-2">
                                    <label className="text-sm font-medium text-slate-700">Criteria {criteria}: Code Quality</label>
                                    <div className="flex gap-4">
                                        {[1, 2, 3, 4, 5].map((score) => (
                                            <label key={score} className="flex items-center gap-2 cursor-pointer">
                                                <input type="radio" name={`criteria-${criteria}`} className="w-4 h-4 text-primary focus:ring-primary" />
                                                <span className="text-sm text-slate-600">{score}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            ))}

                            <div className="flex flex-col gap-1.5">
                                <label className="text-sm font-medium text-slate-700">Constructive Feedback</label>
                                <textarea
                                    className="px-4 py-2.5 rounded-lg border border-slate-200 bg-white/50 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-200 min-h-[150px]"
                                    placeholder="What did they do well? What could be improved?"
                                    required
                                />
                            </div>

                            <div className="flex justify-end pt-4">
                                <Button type="submit">
                                    <CheckCircle size={20} />
                                    Submit Review
                                </Button>
                            </div>
                        </form>
                    </Card>
                </div>

                <div className="space-y-6">
                    <Card>
                        <h3 className="font-semibold text-slate-900 mb-4">Project Details</h3>
                        <div className="space-y-4">
                            <div>
                                <p className="text-xs text-slate-500 uppercase tracking-wider">Project</p>
                                <p className="font-medium text-slate-900">React Basics Project</p>
                            </div>
                            <div>
                                <p className="text-xs text-slate-500 uppercase tracking-wider">Submitted By</p>
                                <p className="font-medium text-slate-900">Anonymous Student</p>
                            </div>
                            <div className="pt-4 space-y-2">
                                <a href="#" className="flex items-center gap-2 text-primary hover:underline text-sm">
                                    <ExternalLink size={16} />
                                    View Live Demo
                                </a>
                                <a href="#" className="flex items-center gap-2 text-primary hover:underline text-sm">
                                    <ExternalLink size={16} />
                                    View Source Code
                                </a>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default PeerReview;
