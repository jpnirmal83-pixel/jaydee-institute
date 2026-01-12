import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter } from 'lucide-react';
import { categories, courses as coursesData } from '../data/mockData';
import { api } from '../services/api';

const Courses = () => {
    const [coursesList, setCoursesList] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const data = await api.getCourses();
                if (data && data.length > 0) {
                    setCoursesList(data);
                } else {
                    setCoursesList(coursesData); // Fallback to mock data if DB empty
                }
            } catch (error) {
                console.error("Error fetching courses:", error);
                setCoursesList(coursesData); // Fallback
            }
        };
        fetchCourses();
    }, []);

    const filteredCourses = coursesList.filter(course => {
        const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory;
        const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            course.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Programs</h1>
                <p className="text-gray-600 max-w-2xl mx-auto">
                    Explore our wide range of industry-oriented courses designed to shape your career.
                </p>
            </div>

            {/* Search and Filter */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
                {/* Categories */}
                <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                    <button
                        onClick={() => setSelectedCategory('all')}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${selectedCategory === 'all'
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                    >
                        All Courses
                    </button>
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => setSelectedCategory(cat.id)}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${selectedCategory === cat.id
                                ? 'bg-blue-600 text-white'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                        >
                            {cat.name}
                        </button>
                    ))}
                </div>

                {/* Search */}
                <div className="relative w-full md:w-80">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                        type="text"
                        placeholder="Search courses..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                </div>
            </div>

            {/* Course Grid */}
            {filteredCourses.length > 0 ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredCourses.map((course) => (
                        <div key={course.id} className="bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow">
                            <div className="h-52 overflow-hidden relative">
                                <img
                                    src={course.image}
                                    alt={course.title}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-blue-600 uppercase tracking-wide">
                                    {course.mode}
                                </div>
                            </div>
                            <div className="p-6">
                                <div className="mb-4">
                                    <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider">
                                        {categories.find(c => c.id === course.category)?.name}
                                    </span>
                                    <h3 className="text-xl font-bold mt-1 text-gray-900">{course.title}</h3>
                                </div>

                                <p className="text-gray-600 text-sm mb-6 line-clamp-2">
                                    {course.description}
                                </p>

                                <div className="space-y-3 pt-4 border-t border-gray-100 text-sm text-gray-600">
                                    <div className="flex justify-between">
                                        <span>Duration:</span>
                                        <span className="font-semibold text-gray-900">{course.duration}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Course Fee:</span>
                                        <span className="font-semibold text-gray-900">{course.fees}</span>
                                    </div>
                                </div>

                                <div className="mt-6 flex gap-3">
                                    <Link
                                        to={`/courses/${course.id}`}
                                        className="flex-1 bg-gray-50 hover:bg-gray-100 text-gray-900 py-2.5 rounded-lg text-sm font-semibold text-center transition-colors"
                                    >
                                        View Details
                                    </Link>
                                    <Link
                                        to="/admissions"
                                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg text-sm font-semibold text-center transition-colors"
                                    >
                                        Apply Now
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 bg-gray-50 rounded-2xl">
                    <Filter className="mx-auto text-gray-300 mb-4" size={48} />
                    <h3 className="text-lg font-semibold text-gray-900">No courses found</h3>
                    <p className="text-gray-500">Try adjusting your search or filter criteria.</p>
                </div>
            )}
        </div>
    );
};

export default Courses;
