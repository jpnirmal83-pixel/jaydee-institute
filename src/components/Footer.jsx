import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-sm">

                    {/* Brand Column */}
                    <div className="space-y-4">
                        <Link to="/" className="flex items-center gap-2 text-white text-xl font-bold">
                            Jay Dee Institute
                        </Link>
                        <p className="text-gray-400 leading-relaxed">
                            Empowering students with industry-ready skills in Banking, Finance, and Management. Join us to shape your professional future.
                        </p>
                        <div className="flex gap-4 pt-2">
                            <a href="#" className="hover:text-blue-500 transition-colors"><Facebook size={20} /></a>
                            <a href="#" className="hover:text-blue-400 transition-colors"><Twitter size={20} /></a>
                            <a href="#" className="hover:text-pink-500 transition-colors"><Instagram size={20} /></a>
                            <a href="#" className="hover:text-blue-600 transition-colors"><Linkedin size={20} /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-semibold text-lg mb-6">Quick Links</h3>
                        <ul className="space-y-3">
                            <li><Link to="/about" className="hover:text-blue-400 transition-colors">About Us</Link></li>
                            <li><Link to="/courses" className="hover:text-blue-400 transition-colors">All Courses</Link></li>
                            <li><Link to="/admissions" className="hover:text-blue-400 transition-colors">Admissions</Link></li>
                            <li><Link to="/faculty" className="hover:text-blue-400 transition-colors">Faculty</Link></li>
                            <li><Link to="/contact" className="hover:text-blue-400 transition-colors">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Popular Courses */}
                    <div>
                        <h3 className="text-white font-semibold text-lg mb-6">Popular Courses</h3>
                        <ul className="space-y-3">
                            <li><Link to="/courses" className="hover:text-blue-400 transition-colors">Banking & Finance</Link></li>
                            <li><Link to="/courses" className="hover:text-blue-400 transition-colors">Financial Planning</Link></li>
                            <li><Link to="/courses" className="hover:text-blue-400 transition-colors">MBA/PGDM</Link></li>
                            <li><Link to="/courses" className="hover:text-blue-400 transition-colors">Digital Marketing</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-white font-semibold text-lg mb-6">Contact Us</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <MapPin className="shrink-0 text-blue-500 mt-0.5" size={18} />
                                <span>No:007 rocky garden 01 Street,<br />randy city-123456.</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="shrink-0 text-blue-500" size={18} />
                                <div className="flex flex-col">
                                    <span>4444789222</span>
                                    <span>5940109777</span>
                                </div>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="shrink-0 text-blue-500" size={18} />
                                <div className="flex flex-col">
                                    <span>sample@gmail.com</span>
                                    <span>sample1@gmail.com</span>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
                    <p>© {new Date().getFullYear()} Jay Dee Institute. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
