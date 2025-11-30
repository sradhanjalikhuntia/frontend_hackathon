import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';
import Input from '../components/Input';

const CreateAssignment = () => {
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        // Mock submission
        navigate('/teacher');
    };

    return (
        <div className="space-y-6">
            <Button variant="ghost" onClick={() => navigate(-1)} className="pl-0">
                <ArrowLeft size={20} />
                Back to Dashboard
            </Button>

            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-slate-900">Create Assignment</h1>
            </div>

            <Card>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <Input
                        label="Assignment Title"
                        placeholder="e.g., React Components Project"
                        required
                    />

                    <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-medium text-slate-700">Description</label>
                        <textarea
                            className="px-4 py-2.5 rounded-lg border border-slate-200 bg-white/50 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-200 min-h-[150px]"
                            placeholder="Describe the assignment requirements..."
                            required
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Input
                            label="Due Date"
                            type="date"
                            required
                        />
                        <Input
                            label="Total Points"
                            type="number"
                            placeholder="100"
                            required
                        />
                    </div>

                    <div className="flex justify-end gap-4 pt-4">
                        <Button type="button" variant="ghost" onClick={() => navigate(-1)}>
                            Cancel
                        </Button>
                        <Button type="submit">
                            <Save size={20} />
                            Publish Assignment
                        </Button>
                    </div>
                </form>
            </Card>
        </div>
    );
};

export default CreateAssignment;
