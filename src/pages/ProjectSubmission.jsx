import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Upload, Link as LinkIcon } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';
import Input from '../components/Input';

const ProjectSubmission = () => {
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
                <h1 className="text-3xl font-bold text-slate-900">Submit Project</h1>
            </div>

            <Card>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="p-4 bg-indigo-50 rounded-lg border border-indigo-100 mb-6">
                        <h3 className="font-semibold text-indigo-900 mb-1">React Basics Project</h3>
                        <p className="text-sm text-indigo-700">Due: Nov 30, 2023 • 20 Points</p>
                    </div>

                    <Input
                        label="Project Title"
                        placeholder="My Awesome React App"
                        required
                    />

                    <Input
                        label="GitHub Repository URL"
                        placeholder="https://github.com/username/repo"
                        required
                    />

                    <Input
                        label="Live Demo URL"
                        placeholder="https://my-app.vercel.app"
                    />

                    <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-medium text-slate-700">Notes for Reviewer</label>
                        <textarea
                            className="px-4 py-2.5 rounded-lg border border-slate-200 bg-white/50 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-200 min-h-[100px]"
                            placeholder="Any specific areas you want feedback on?"
                        />
                    </div>

                    <div className="flex justify-end gap-4 pt-4">
                        <Button type="button" variant="ghost" onClick={() => navigate(-1)}>
                            Cancel
                        </Button>
                        <Button type="submit">
                            <Upload size={20} />
                            Submit Project
                        </Button>
                    </div>
                </form>
            </Card>
        </div>
    );
};

export default ProjectSubmission;
