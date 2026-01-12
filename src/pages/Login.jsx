import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Lock, Mail, ArrowRight, UserCircle, GraduationCap, Home } from 'lucide-react';

const Login = () => {
    const [userType, setUserType] = useState('student'); // Default to student
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const location = useLocation();

    const from = location.state?.from?.pathname || (userType === 'admin' ? '/admin' : '/');

    const handleLogin = (e) => {
        e.preventDefault();
        setError('');

        if (userType === 'admin') {
            // Admin Authentication
            if (email === 'jpnirmal8304@gmail.com' && password === 'Jpnirmal1109!&8304') {
                localStorage.setItem('isAuthenticated', 'true');
                localStorage.setItem('userRole', 'admin');
                navigate('/admin');
            } else {
                setError('Invalid Admin credentials');
            }
        } else {
            // Student Authentication (Real Data from Admissions)
            const applications = JSON.parse(localStorage.getItem('admissions') || '[]');
            const student = applications.find(app => app.email.toLowerCase() === email.toLowerCase() && app.password === password);

            if (student) {
                localStorage.setItem('isAuthenticated', 'true');
                localStorage.setItem('userRole', 'student');
                // Store current student info to display personalized content if needed
                localStorage.setItem('currentUser', JSON.stringify({ name: student.fullName, email: student.email }));
                navigate('/');
            } else {
                setError('Invalid Student credentials. Please ensure you have applied for admission first.');
            }
        }
    };

    const handleReset = () => {
        setEmail('');
        setPassword('');
        setError('');
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-8 md:p-10 border border-gray-100 transition-all duration-300 relative">

                {/* User Type Toggle */}
                <div className="flex bg-gray-100 p-1 rounded-xl mb-8">
                    <button
                        onClick={() => { setUserType('student'); setError(''); }}
                        className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-bold transition-all ${userType === 'student'
                                ? 'bg-white text-blue-600 shadow-sm'
                                : 'text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        <GraduationCap size={18} />
                        Student
                    </button>
                    <button
                        onClick={() => { setUserType('admin'); setError(''); }}
                        className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-bold transition-all ${userType === 'admin'
                                ? 'bg-white text-blue-600 shadow-sm'
                                : 'text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        <UserCircle size={18} />
                        Admin
                    </button>
                </div>

                <div className="text-center mb-8">
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${userType === 'admin' ? 'bg-purple-100 text-purple-600' : 'bg-blue-100 text-blue-600'
                        }`}>
                        {userType === 'admin' ? <Lock size={32} /> : <GraduationCap size={32} />}
                    </div>
                    <h1 className="text-2xl font-bold text-gray-900">
                        {userType === 'admin' ? 'Admin Portal' : 'Student Portal'}
                    </h1>
                    <p className="text-sm text-gray-500 mt-2">
                        {userType === 'admin' ? 'Restricted access for administrators' : 'Sign in to access your dashboard'}
                    </p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
                    {error && (
                        <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm text-center border border-red-100 animate-pulse">
                            {error}
                        </div>
                    )}

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                placeholder={userType === 'admin' ? "admin@jaydee.edu.in" : "Enter your email"}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                placeholder="•••••••"
                            />
                        </div>
                    </div>

                    <div className="flex gap-3 pt-2">
                        <button
                            type="button"
                            onClick={handleReset}
                            className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-bold hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
                        >
                            Reset
                        </button>
                        <button
                            type="submit"
                            className={`flex-[2] text-white py-3 rounded-xl font-bold transition-colors flex items-center justify-center gap-2 group ${userType === 'admin' ? 'bg-purple-600 hover:bg-purple-700' : 'bg-blue-600 hover:bg-blue-700'
                                }`}
                        >
                            Sign In <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>

                </form>

                <div className="mt-8 pt-6 border-t border-gray-100 text-center">
                    <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-blue-600 font-medium transition-colors">
                        <Home size={18} />
                        Back to Home
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Login;
