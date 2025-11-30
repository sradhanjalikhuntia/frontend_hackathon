import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [users, setUsers] = useState(() => {
        const savedUsers = localStorage.getItem('users');
        return savedUsers ? JSON.parse(savedUsers) : [
            { id: 'student1', password: 'password', name: 'John Doe', role: 'student', email: 'student@example.com' },
            { id: 'teacher1', password: 'password', name: 'Prof. Smith', role: 'teacher', email: 'teacher@example.com' }
        ];
    });

    const login = (id, password) => {
        const foundUser = users.find(u => u.id === id && u.password === password);
        if (foundUser) {
            setUser(foundUser);
            return { success: true, role: foundUser.role };
        }
        return { success: false, message: 'Invalid ID or Password' };
    };

    const signup = (userData) => {
        if (users.find(u => u.id === userData.id)) {
            return { success: false, message: 'User ID already exists' };
        }
        const newUser = { ...userData };
        const updatedUsers = [...users, newUser];
        setUsers(updatedUsers);
        localStorage.setItem('users', JSON.stringify(updatedUsers));
        setUser(newUser);
        return { success: true, role: newUser.role };
    };

    const logout = () => {
        setUser(null);
    };

    const getAllUsers = () => {
        return users;
    };

    const getStudents = () => {
        return users.filter(u => u.role === 'student');
    };

    const getTeachers = () => {
        return users.filter(u => u.role === 'teacher');
    };

    const getUserCount = () => {
        return users.length;
    };

    const removeUser = (userId) => {
        const updatedUsers = users.filter(u => u.id !== userId);
        setUsers(updatedUsers);
        localStorage.setItem('users', JSON.stringify(updatedUsers));
        return { success: true };
    };

    return (
        <AuthContext.Provider value={{ user, login, signup, logout, getAllUsers, getStudents, getTeachers, getUserCount, removeUser }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
