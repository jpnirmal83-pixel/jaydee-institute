import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, GraduationCap, ChevronDown, CreditCard, LogIn } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import QRCode from "react-qr-code";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isPaymentOpen, setIsPaymentOpen] = useState(false);

    // UPI Payment String for 1 Rupee
    // Format: upi://pay?pa=<UPI_ID>&pn=<NAME>&am=<AMOUNT>&cu=<CURRENCY>
    const upiString = "upi://pay?pa=jaydeeinstitute@upi&pn=Jay Dee Institute&am=1.00&cu=INR";

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About Us', path: '/about' },
        { name: 'Courses', path: '/courses' },
        { name: 'Admissions', path: '/admissions' },
        { name: 'Faculty', path: '/faculty' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <>
            <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-20">
                        {/* Logo */}
                        <Link to="/" className="flex items-center gap-2">
                            <div className="bg-blue-600 p-2 rounded-lg text-white">
                                <GraduationCap size={28} />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-xl font-bold text-gray-900 leading-tight">Jay Dee</span>
                                <span className="text-xs font-medium text-blue-600 tracking-wider">INSTITUTE</span>
                            </div>
                        </Link>

                        {/* Desktop Navigation */}
                        <div className="hidden md:flex items-center gap-6">
                            {navLinks.map((link) => (
                                <NavLink
                                    key={link.name}
                                    to={link.path}
                                    className={({ isActive }) =>
                                        `text-sm font-medium transition-colors duration-200 hover:text-blue-600 ${isActive ? 'text-blue-600' : 'text-gray-600'
                                        }`
                                    }
                                >
                                    {link.name}
                                </NavLink>
                            ))}
                            <Link
                                to="/login"
                                className="flex items-center gap-2 text-gray-600 hover:text-blue-600 font-medium text-sm px-4 py-2 transition-colors"
                            >
                                <LogIn size={18} />
                                Sign In
                            </Link>
                            <button
                                onClick={() => setIsPaymentOpen(true)}
                                className="flex items-center gap-2 text-gray-600 hover:text-blue-600 font-medium text-sm border border-gray-200 px-4 py-2 rounded-lg hover:border-blue-600 transition-all"
                            >
                                <CreditCard size={18} />
                                Payment
                            </button>
                            <Link
                                to="/admissions"
                                className="bg-blue-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold shadow-lg shadow-blue-600/20 hover:bg-blue-700 transition-all hover:scale-105 active:scale-95"
                            >
                                Apply Now
                            </Link>
                        </div>

                        {/* Mobile Menu Button */}
                        <div className="md:hidden flex items-center">
                            <button
                                onClick={() => setIsOpen(!isOpen)}
                                className="text-gray-600 hover:text-blue-600 p-2 focus:outline-none"
                            >
                                {isOpen ? <X size={24} /> : <Menu size={24} />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Navigation */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="md:hidden bg-white border-b border-gray-100 overflow-hidden"
                        >
                            <div className="px-4 pt-2 pb-6 space-y-2">
                                {navLinks.map((link) => (
                                    <NavLink
                                        key={link.name}
                                        to={link.path}
                                        onClick={() => setIsOpen(false)}
                                        className={({ isActive }) =>
                                            `block px-3 py-3 rounded-md text-base font-medium ${isActive
                                                ? 'bg-blue-50 text-blue-600'
                                                : 'text-gray-600 hover:bg-gray-50 hover:text-blue-600'
                                            }`
                                        }
                                    >
                                        {link.name}
                                    </NavLink>
                                ))}
                                <Link
                                    to="/login"
                                    onClick={() => setIsOpen(false)}
                                    className="w-full flex items-center justify-center gap-2 px-3 py-3 rounded-md text-base font-medium text-gray-600 hover:bg-gray-50 hover:text-blue-600 border border-gray-200 mt-2"
                                >
                                    <LogIn size={20} />
                                    Sign In
                                </Link>
                                <button
                                    onClick={() => {
                                        setIsOpen(false);
                                        setIsPaymentOpen(true);
                                    }}
                                    className="w-full flex items-center justify-center gap-2 px-3 py-3 rounded-md text-base font-medium text-gray-600 hover:bg-gray-50 hover:text-blue-600 border border-gray-200 mt-2"
                                >
                                    <CreditCard size={20} />
                                    Make Payment
                                </button>
                                <div className="pt-4">
                                    <Link
                                        to="/admissions"
                                        onClick={() => setIsOpen(false)}
                                        className="block w-full text-center bg-blue-600 text-white px-5 py-3 rounded-lg font-semibold shadow-md active:scale-95 transition-transform"
                                    >
                                        Apply Now
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>

            {/* Payment Modal */}
            <AnimatePresence>
                {isPaymentOpen && (
                    <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                            onClick={() => setIsPaymentOpen(false)}
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white rounded-2xl shadow-xl w-full max-w-md relative z-10 overflow-hidden"
                        >
                            <div className="p-6">
                                <div className="flex justify-between items-center mb-6">
                                    <h3 className="text-xl font-bold text-gray-900">Scan to Pay</h3>
                                    <button
                                        onClick={() => setIsPaymentOpen(false)}
                                        className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                                    >
                                        <X size={20} className="text-gray-500" />
                                    </button>
                                </div>

                                <div className="flex flex-col items-center mb-8">
                                    <div className="bg-white p-4 rounded-xl shadow-md border border-gray-100 mb-4 flex items-center justify-center">
                                        <div className="w-48 h-48 flex items-center justify-center">
                                            <QRCode
                                                value={upiString}
                                                size={180}
                                                style={{ height: "auto", maxWidth: "100%", width: "100%" }}
                                                viewBox={`0 0 256 256`}
                                            />
                                        </div>
                                    </div>
                                    <p className="text-lg font-bold text-gray-900">₹ 1.00</p>
                                    <p className="text-gray-500 text-sm">Scan with any UPI App</p>
                                </div>

                                <div className="space-y-3">
                                    <p className="text-sm font-medium text-gray-700 mb-2">Other Payment Modes:</p>
                                    <button className="w-full flex items-center justify-between p-3 border rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all group">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-6 bg-blue-600 rounded bg-gradient-to-r from-blue-600 to-blue-400"></div>
                                            <span className="text-gray-700 font-medium group-hover:text-blue-700">Credit / Debit Card</span>
                                        </div>
                                        <ChevronDown size={16} className="text-gray-400 group-hover:text-blue-600" />
                                    </button>
                                    <button className="w-full flex items-center justify-between p-3 border rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all group">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-6 bg-green-600 rounded bg-gradient-to-r from-green-600 to-green-400"></div>
                                            <span className="text-gray-700 font-medium group-hover:text-blue-700">Net Banking</span>
                                        </div>
                                        <ChevronDown size={16} className="text-gray-400 group-hover:text-blue-600" />
                                    </button>
                                </div>
                            </div>
                            <div className="bg-gray-50 p-4 text-center border-t border-gray-100">
                                <p className="text-xs text-gray-500">Secure Payment Gateway</p>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
