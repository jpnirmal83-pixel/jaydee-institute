import React from 'react';
import { Target, Eye, Globe } from 'lucide-react';

const About = () => {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            {/* Overview */}
            <div className="text-center max-w-3xl mx-auto mb-20">
                <h1 className="text-4xl font-bold text-gray-900 mb-6">About Jay Dee Institute</h1>
                <p className="text-lg text-gray-600 leading-relaxed">
                    Established with a vision to transform education, Jay Dee Institute of Management & Professional Studies is a premier institution dedicated to excellence in Banking, Finance, and Management education.
                </p>
            </div>

            {/* Vision & Mission */}
            <div className="grid md:grid-cols-2 gap-12 mb-20">
                <div className="bg-blue-50 p-10 rounded-3xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-10">
                        <Eye size={120} />
                    </div>
                    <h2 className="text-2xl font-bold text-blue-900 mb-4 flex items-center gap-3">
                        <Eye className="text-blue-600" /> Our Vision
                    </h2>
                    <p className="text-blue-800 leading-relaxed">
                        To be a globally recognized center of excellence in professional education, fostering leadership, innovation, and ethical values in future business leaders.
                    </p>
                </div>

                <div className="bg-indigo-50 p-10 rounded-3xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-10">
                        <Target size={120} />
                    </div>
                    <h2 className="text-2xl font-bold text-indigo-900 mb-4 flex items-center gap-3">
                        <Target className="text-indigo-600" /> Our Mission
                    </h2>
                    <p className="text-indigo-800 leading-relaxed">
                        To provide high-quality, practical education that empowers students with the skills and knowledge required to succeed in a dynamic global economy.
                    </p>
                </div>
            </div>

            {/* Stats/Certifications */}
            <div className="bg-gray-900 text-white rounded-3xl p-12 mb-20">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                    <div>
                        <div className="text-4xl font-bold text-blue-400 mb-2">15+</div>
                        <div className="text-gray-400">Years of Excellence</div>
                    </div>
                    <div>
                        <div className="text-4xl font-bold text-blue-400 mb-2">5000+</div>
                        <div className="text-gray-400">Alumni Network</div>
                    </div>
                    <div>
                        <div className="text-4xl font-bold text-blue-400 mb-2">50+</div>
                        <div className="text-gray-400">Industry Partners</div>
                    </div>
                    <div>
                        <div className="text-4xl font-bold text-blue-400 mb-2">100%</div>
                        <div className="text-gray-400">Placement Assistance</div>
                    </div>
                </div>
            </div>

            {/* Content Block */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <img
                        src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=1000"
                        alt="Campus"
                        className="rounded-2xl shadow-xl"
                    />
                </div>
                <div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-6">Why We Stand Out</h2>
                    <ul className="space-y-4 text-gray-600">
                        <li className="flex gap-3">
                            <span className="w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center shrink-0">✓</span>
                            Industry-aligned curriculum updated regularly.
                        </li>
                        <li className="flex gap-3">
                            <span className="w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center shrink-0">✓</span>
                            State-of-the-art infrastructure and learning resources.
                        </li>
                        <li className="flex gap-3">
                            <span className="w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center shrink-0">✓</span>
                            Focus on holistic development including soft skills.
                        </li>
                        <li className="flex gap-3">
                            <span className="w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center shrink-0">✓</span>
                            Strong network of corporate connections for internships.
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default About;
