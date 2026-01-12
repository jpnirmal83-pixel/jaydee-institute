import React, { useState } from 'react';
import { Outlet, NavLink, Link, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    BookOpen,
    Users,
    MessageSquare,
    Settings,
    LogOut,
    Menu,
    GraduationCap
} from 'lucide-react';

const AdminLayout = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('isAuthenticated');
        navigate('/login');
    };

    const menuItems = [
        { name: 'Dashboard', icon: LayoutDashboard, path: '/admin' },
        { name: 'Courses', icon: BookOpen, path: '/admin/courses' },
        { name: 'Students', icon: Users, path: '/admin/students' },
        { name: 'Enquiries', icon: MessageSquare, path: '/admin/enquiries' },
        { name: 'Settings', icon: Settings, path: '/admin/settings' },
    ];

    return (
        <div className="min-h-screen bg-gray-100 flex">
            {/* Sidebar */}
            <aside
                className={`bg-white shadow-xl fixed md:static inset-y-0 left-0 z-40 transform transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0 w-64' : '-translate-x-full md:translate-x-0 md:w-20'
                    }`}
            >
                <div className="h-full flex flex-col">
                    <div className="h-16 flex items-center justify-center border-b border-gray-100">
                        <Link to="/" className="flex items-center gap-2 text-blue-600 font-bold overflow-hidden">
                            <GraduationCap size={28} className="shrink-0" />
                            <span className={`whitespace-nowrap ${!isSidebarOpen && 'hidden md:hidden'}`}>Admin Panel</span>
                        </Link>
                    </div>

                    <nav className="flex-1 py-4 space-y-1 px-3">
                        {menuItems.map((item) => (
                            <NavLink
                                key={item.name}
                                to={item.path}
                                end={item.path === '/admin'} // Exact match for dashboard root
                                className={({ isActive }) =>
                                    `flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-colors ${isActive
                                        ? 'bg-blue-50 text-blue-600'
                                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                    }`
                                }
                            >
                                <item.icon size={20} className="shrink-0" />
                                <span className={`${!isSidebarOpen && 'hidden md:hidden'}`}>{item.name}</span>
                            </NavLink>
                        ))}
                    </nav>

                    <div className="p-3 border-t border-gray-100">
                        <button
                            onClick={handleLogout}
                            className="w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
                        >
                            <LogOut size={20} />
                            <span className={`${!isSidebarOpen && 'hidden md:hidden'}`}>Logout</span>
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-w-0">
                <header className="bg-white shadow-sm h-16 flex items-center px-6 sticky top-0 z-30">
                    <button
                        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                        className="text-gray-500 hover:text-gray-700 focus:outline-none md:hidden"
                    >
                        <Menu size={24} />
                    </button>
                    <div className="ml-auto flex items-center gap-4">
                        <span className="text-sm font-medium text-gray-700">Admin User</span>
                        <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                            A
                        </div>
                    </div>
                </header>

                <main className="p-6 flex-1 overflow-auto">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;
