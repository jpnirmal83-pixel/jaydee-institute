import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, Banknote, Book, Calendar, Globe } from 'lucide-react';
import { courses } from '../data/mockData';

const CourseDetail = () => {
    const { id } = useParams();
    const course = courses.find(c => c.id === parseInt(id));

    if (!course) {
        return (
            <div className="min-h-[50vh] flex flex-col items-center justify-center">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Course Not Found</h2>
                <Link to="/courses" className="text-blue-600 hover:underline">Back to Courses</Link>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <Link to="/courses" className="inline-flex items-center gap-2 text-gray-500 hover:text-blue-600 mb-8 transition-colors">
                <ArrowLeft size={20} /> Back to Courses
            </Link>

            <div className="grid lg:grid-cols-3 gap-12">
                {/* Main Content */}
                <div className="lg:col-span-2">
                    <div className="prose max-w-none">
                        <span className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold mb-4 capitalize">
                            {course.category}
                        </span>
                        <h1 className="text-4xl font-bold text-gray-900 mb-6">{course.title}</h1>

                        <img
                            src={course.image}
                            alt={course.title}
                            className="w-full h-80 object-cover rounded-2xl mb-8 shadow-sm"
                        />

                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Course Description</h2>
                        <p className="text-gray-600 mb-8 text-lg leading-relaxed">
                            {course.description}
                        </p>

                        <h2 className="text-2xl font-bold text-gray-900 mb-4">What You Will Learn</h2>
                        <ul className="grid md:grid-cols-2 gap-4 mb-8">
                            {['Industry Standard Curriculum', 'Practical Case Studies', 'Expert Mentorship', 'Job Readiness'].map((item, idx) => (
                                <li key={idx} className="flex items-center gap-3 text-gray-700 bg-gray-50 p-3 rounded-lg">
                                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Sidebar Info */}
                <div className="lg:col-span-1">
                    <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 sticky top-24">
                        <h3 className="text-xl font-bold text-gray-900 mb-6">Course Information</h3>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <Clock className="text-blue-500 mt-1" />
                                <div>
                                    <p className="text-sm text-gray-500">Duration</p>
                                    <p className="font-semibold text-gray-900">{course.duration}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <Banknote className="text-blue-500 mt-1" />
                                <div>
                                    <p className="text-sm text-gray-500">Fees</p>
                                    <p className="font-semibold text-gray-900">{course.fees}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <Globe className="text-blue-500 mt-1" />
                                <div>
                                    <p className="text-sm text-gray-500">Mode</p>
                                    <p className="font-semibold text-gray-900">{course.mode}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <Calendar className="text-blue-500 mt-1" />
                                <div>
                                    <p className="text-sm text-gray-500">Next Batch</p>
                                    <p className="font-semibold text-gray-900">Enrolling Now</p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 space-y-3">
                            <Link
                                to="/admissions"
                                className="block w-full bg-blue-600 text-white text-center py-3 rounded-lg font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20"
                            >
                                Apply Now
                            </Link>
                            <button
                                className="block w-full bg-white text-gray-700 border border-gray-200 text-center py-3 rounded-lg font-bold hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                            >
                                <Book size={18} /> Download Syllabus
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CourseDetail;
