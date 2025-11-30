import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Users, Clock, CheckCircle, Trash2 } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';
import { useAuth } from '../context/AuthContext';

const TeacherDashboard = () => {
    const navigate = useNavigate();
    const { getStudents, getAllUsers, removeUser } = useAuth();

    const students = getStudents();
    const allUsers = getAllUsers();

    const handleRemoveStudent = (studentId, studentName) => {
        if (window.confirm(`Are you sure you want to remove ${studentName}?`)) {
            removeUser(studentId);
        }
    };

    const assignments = [
        { id: 1, title: 'React Basics Project', dueDate: '2023-11-30', submissions: 12, total: 20, status: 'Active' },
        { id: 2, title: 'Data Structures Essay', dueDate: '2023-12-05', submissions: 5, total: 20, status: 'Draft' },
    ];

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
                    <p className="text-slate-600">Manage your assignments and students</p>
                </div>
                <Button onClick={() => navigate('/teacher/create')}>
                    <Plus size={20} />
                    Create Assignment
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="flex items-center gap-4">
                    <div className="p-3 bg-indigo-100 text-indigo-600 rounded-lg">
                        <Users size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-slate-500">Total Students</p>
                        <p className="text-2xl font-bold text-slate-900">{students.length}</p>
                    </div>
                </Card>
                <Card className="flex items-center gap-4">
                    <div className="p-3 bg-purple-100 text-purple-600 rounded-lg">
                        <Clock size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-slate-500">Active Assignments</p>
                        <p className="text-2xl font-bold text-slate-900">3</p>
                    </div>
                </Card>
                <Card className="flex items-center gap-4">
                    <div className="p-3 bg-green-100 text-green-600 rounded-lg">
                        <CheckCircle size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-slate-500">Completed Reviews</p>
                        <p className="text-2xl font-bold text-slate-900">156</p>
                    </div>
                </Card>
            </div>

            <h2 className="text-xl font-bold text-slate-900 mt-8">Recent Assignments</h2>
            <div className="grid gap-4">
                {assignments.map((assignment) => (
                    <Card key={assignment.id} className="flex items-center justify-between hover:shadow-lg transition-shadow cursor-pointer">
                        <div>
                            <h3 className="font-semibold text-lg text-slate-900">{assignment.title}</h3>
                            <p className="text-sm text-slate-500">Due: {assignment.dueDate}</p>
                        </div>
                        <div className="flex items-center gap-6">
                            <div className="text-right">
                                <p className="text-sm font-medium text-slate-900">{assignment.submissions}/{assignment.total}</p>
                                <p className="text-xs text-slate-500">Submissions</p>
                            </div>
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${assignment.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-700'
                                }`}>
                                {assignment.status}
                            </span>
                        </div>
                    </Card>
                ))}
            </div>

            <h2 className="text-xl font-bold text-slate-900 mt-8">Registered Students</h2>
            <Card>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-slate-200">
                                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Student ID</th>
                                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Name</th>
                                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Email</th>
                                <th className="text-right py-3 px-4 text-sm font-semibold text-slate-700">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {students.length === 0 ? (
                                <tr>
                                    <td colSpan="4" className="text-center py-8 text-slate-500">
                                        No students registered yet
                                    </td>
                                </tr>
                            ) : (
                                students.map((student) => (
                                    <tr key={student.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                                        <td className="py-3 px-4 text-sm text-slate-900">{student.id}</td>
                                        <td className="py-3 px-4 text-sm text-slate-900">{student.name}</td>
                                        <td className="py-3 px-4 text-sm text-slate-600">{student.email}</td>
                                        <td className="py-3 px-4 text-right">
                                            <button
                                                onClick={() => handleRemoveStudent(student.id, student.name)}
                                                className="text-red-600 hover:text-red-800 hover:bg-red-50 p-2 rounded-lg transition-colors"
                                                title="Remove student"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};

export default TeacherDashboard;
