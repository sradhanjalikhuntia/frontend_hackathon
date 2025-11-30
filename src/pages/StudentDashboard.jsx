import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Clock, CheckCircle, Upload } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';

const StudentDashboard = () => {
    const navigate = useNavigate();

    const pendingAssignments = [
        { id: 1, title: 'React Basics Project', dueDate: '2023-11-30', status: 'Pending' },
        { id: 2, title: 'Data Structures Essay', dueDate: '2023-12-05', status: 'Pending' },
    ];

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">My Dashboard</h1>
                    <p className="text-slate-600">Track your progress and assignments</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="flex items-center gap-4">
                    <div className="p-3 bg-indigo-100 text-indigo-600 rounded-lg">
                        <BookOpen size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-slate-500">Pending Tasks</p>
                        <p className="text-2xl font-bold text-slate-900">2</p>
                    </div>
                </Card>
                <Card className="flex items-center gap-4">
                    <div className="p-3 bg-purple-100 text-purple-600 rounded-lg">
                        <Clock size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-slate-500">Hours Spent</p>
                        <p className="text-2xl font-bold text-slate-900">12.5</p>
                    </div>
                </Card>
                <Card className="flex items-center gap-4">
                    <div className="p-3 bg-green-100 text-green-600 rounded-lg">
                        <CheckCircle size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-slate-500">Completed</p>
                        <p className="text-2xl font-bold text-slate-900">8</p>
                    </div>
                </Card>
            </div>

            <h2 className="text-xl font-bold text-slate-900 mt-8">Pending Assignments</h2>
            <div className="grid gap-4">
                {pendingAssignments.map((assignment) => (
                    <Card key={assignment.id} className="flex items-center justify-between hover:shadow-lg transition-shadow">
                        <div>
                            <h3 className="font-semibold text-lg text-slate-900">{assignment.title}</h3>
                            <p className="text-sm text-slate-500">Due: {assignment.dueDate}</p>
                        </div>
                        <Button onClick={() => navigate('/student/submit')}>
                            <Upload size={18} />
                            Submit Work
                        </Button>
                    </Card>
                ))}
            </div>

            <div className="mt-8 p-4 bg-blue-50 rounded-xl border border-blue-100 flex items-center justify-between">
                <div>
                    <h3 className="font-semibold text-blue-900">Peer Reviews Required</h3>
                    <p className="text-sm text-blue-700">You have 2 pending peer reviews to complete.</p>
                </div>
                <Button variant="primary" onClick={() => navigate('/student/review')}>
                    Start Review
                </Button>
            </div>
        </div>
    );
};

export default StudentDashboard;
