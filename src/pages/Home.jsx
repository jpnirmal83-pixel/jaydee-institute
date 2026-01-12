import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Award, Users, CheckCircle, Clock, Globe, Briefcase } from 'lucide-react';
import { courses, testimonials } from '../data/mockData';

// Import local assets
import libraryImg from '../assets/library.png';
import graduationImg from '../assets/graduation.png';
import classroomImg from '../assets/classroom.png';
import campusImg from '../assets/campus.png';

// Import Partner Logos
import logoHDFC from '../assets/logo_hdfc.png';
import logoICICI from '../assets/logo_icici.png';
import logoAxis from '../assets/logo_axis.png';
import logoSBI from '../assets/logo_sbi.png';
import logoBajaj from '../assets/logo_bajaj.png';
import logoLIC from '../assets/logo_lic.png';

const partners = [
    { name: 'HDFC Bank', logo: logoHDFC },
    { name: 'ICICI Bank', logo: logoICICI },
    { name: 'Axis Bank', logo: logoAxis },
    { name: 'SBI', logo: logoSBI },
    { name: 'Bajaj Finserv', logo: logoBajaj },
    { name: 'LIC', logo: logoLIC },
];

const Home = () => {
    return (
        <div className="space-y-20 pb-20">

            {/* Hero Section */}
            <section className="relative bg-blue-900 text-white overflow-hidden">
                <div className="absolute inset-0 bg-black/40 z-[5]"></div>
                <div
                    className="absolute inset-0 bg-cover bg-center opacity-40 z-0"
                    style={{ backgroundImage: `url(${campusImg})` }}
                ></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-3xl"
                    >
                        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
                            Empowering Future Leaders in <span className="text-blue-400">Banking & Finance</span>
                        </h1>
                        <p className="text-xl text-gray-200 mb-8 leading-relaxed">
                            Join Jay Dee Institute to gain practical skills, industry certifications, and the confidence to excel in the corporate world.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link
                                to="/courses"
                                className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all flex items-center gap-2"
                            >
                                Explore Courses <ArrowRight size={20} />
                            </Link>
                            <Link
                                to="/admissions"
                                className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all border border-white/20"
                            >
                                Apply Now
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Stats / Impact Section */}
            <section className="bg-blue-600 py-12 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        <div>
                            <div className="text-4xl font-bold mb-2">15+</div>
                            <div className="text-blue-200 text-sm uppercase tracking-wider font-semibold">Years of Experience</div>
                        </div>
                        <div>
                            <div className="text-4xl font-bold mb-2">10k+</div>
                            <div className="text-blue-200 text-sm uppercase tracking-wider font-semibold">Alumni Network</div>
                        </div>
                        <div>
                            <div className="text-4xl font-bold mb-2">100%</div>
                            <div className="text-blue-200 text-sm uppercase tracking-wider font-semibold">Placement Assistance</div>
                        </div>
                        <div>
                            <div className="text-4xl font-bold mb-2">50+</div>
                            <div className="text-blue-200 text-sm uppercase tracking-wider font-semibold">Corporate Partners</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features / Why Choose Us */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Jay Dee Institute?</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        We are dedicated to providing top-tier meaningful education that translates into real-world success.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {[
                        { icon: BookOpen, title: 'Practical Curriculum', desc: 'Courses designed with industry experts to ensure meaningful learning.' },
                        { icon: Users, title: 'Expert Faculty', desc: 'Learn from experienced professionals and academicians.' },
                        { icon: Award, title: 'Placement Assistance', desc: 'Dedicated support to help you land your dream job.' },
                    ].map((feature, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.2 }}
                            className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-shadow border border-gray-100"
                        >
                            <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                                <feature.icon size={28} />
                            </div>
                            <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                            <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Featured Courses */}
            <section className="bg-gray-50 py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-2">Featured Courses</h2>
                            <p className="text-gray-600">Start your journey with our most popular programs.</p>
                        </div>
                        <Link to="/courses" className="text-blue-600 font-semibold hover:text-blue-700 flex items-center gap-1">
                            View All <ArrowRight size={18} />
                        </Link>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {courses.slice(0, 3).map((course) => (
                            <div key={course.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all group">
                                <div className="h-48 overflow-hidden">
                                    <img
                                        src={course.image}
                                        alt={course.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                </div>
                                <div className="p-6">
                                    <div className="flex items-center gap-2 mb-3">
                                        <span className="px-3 py-1 bg-blue-50 text-blue-600 text-xs font-medium rounded-full uppercase tracking-wide">
                                            {course.category}
                                        </span>
                                        <span className="text-xs text-gray-500">{course.mode}</span>
                                    </div>
                                    <h3 className="text-xl font-bold mb-2 group-hover:text-blue-600 transition-colors">
                                        {course.title}
                                    </h3>
                                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                                        {course.shortDescription}
                                    </p>
                                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                                        <span className="text-blue-600 font-bold">{course.fees}</span>
                                        <Link to={`/courses/${course.id}`} className="text-sm font-semibold text-gray-900 hover:text-blue-600">
                                            Details
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Life at Campus Gallery */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Life at Jay Dee Institute</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Experience a vibrant campus life that fosters learning, creativity, and personal growth.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 h-[500px] md:h-[400px]">
                    <div className="lg:col-span-2 relative group overflow-hidden rounded-2xl h-full">
                        <img src={libraryImg} alt="Library" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                        <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                            <h3 className="text-white font-bold text-xl">World-Class Library</h3>
                        </div>
                    </div>
                    <div className="relative group overflow-hidden rounded-2xl h-full">
                        <img src={classroomImg} alt="Classroom" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                        <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                            <h3 className="text-white font-bold text-lg">Smart Classrooms</h3>
                        </div>
                    </div>
                    <div className="relative group overflow-hidden rounded-2xl h-full">
                        <img src={graduationImg} alt="Graduation" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                        <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                            <h3 className="text-white font-bold text-lg">Student Success</h3>
                        </div>
                    </div>
                </div>
            </section>

            {/* Partners / Recruiters Marquee */}
            <section className="py-16 bg-blue-50 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 text-center">
                    <p className="text-lg font-bold text-blue-900">Our Top Recruiters & Partners</p>
                </div>
                <div className="flex gap-8 animate-marquee whitespace-nowrap overflow-x-hidden relative items-center">
                    {/* First Loop */}
                    {partners.map((partner, i) => (
                        <div key={i} className="flex-shrink-0 bg-white p-6 rounded-xl shadow-sm border border-blue-100 h-28 w-56 flex items-center justify-center">
                            <img
                                src={partner.logo}
                                alt={partner.name}
                                className="max-h-full max-w-full object-contain"
                            />
                        </div>
                    ))}
                    {/* Second Loop (Duplicate) */}
                    {partners.map((partner, i) => (
                        <div key={`dup-${i}`} className="flex-shrink-0 bg-white p-6 rounded-xl shadow-sm border border-blue-100 h-28 w-56 flex items-center justify-center">
                            <img
                                src={partner.logo}
                                alt={partner.name}
                                className="max-h-full max-w-full object-contain"
                            />
                        </div>
                    ))}
                    {/* Third Loop (Duplicate for safety) */}
                    {partners.map((partner, i) => (
                        <div key={`dup2-${i}`} className="flex-shrink-0 bg-white p-6 rounded-xl shadow-sm border border-blue-100 h-28 w-56 flex items-center justify-center">
                            <img
                                src={partner.logo}
                                alt={partner.name}
                                className="max-h-full max-w-full object-contain"
                            />
                        </div>
                    ))}
                </div>
            </section>

            {/* Testimonials */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold text-center mb-16">Student Success Stories</h2>
                <div className="grid md:grid-cols-2 gap-8">
                    {testimonials.map((t, idx) => (
                        <div key={idx} className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm relative">
                            <div className="flex items-center gap-4 mb-6">
                                <img src={t.image} alt={t.name} className="w-16 h-16 rounded-full object-cover" />
                                <div>
                                    <h4 className="font-bold text-lg">{t.name}</h4>
                                    <p className="text-blue-600 text-sm">{t.course}</p>
                                </div>
                            </div>
                            <p className="text-gray-600 italic">"{t.text}"</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-blue-600 rounded-3xl p-8 md:p-12 text-center text-white relative overflow-hidden">
                    <div className="relative z-10">
                        <h2 className="text-3xl font-bold mb-4">Ready to Start Your Journey?</h2>
                        <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
                            Admissions are open for the upcoming batch. Apply now to secure your spot.
                        </p>
                        <Link
                            to="/admissions"
                            className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors"
                        >
                            Apply for Admission
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
