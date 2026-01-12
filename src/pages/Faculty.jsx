import React, { useState, useEffect } from 'react';
import { faculty as facultyData } from '../data/mockData';
import { Linkedin, Mail } from 'lucide-react';
import { api } from '../services/api';

const Faculty = () => {
    const [facultyList, setFacultyList] = useState([]);

    useEffect(() => {
        const fetchFaculty = async () => {
            try {
                const data = await api.getFaculty();
                if (data && data.length > 0) {
                    setFacultyList(data);
                } else {
                    setFacultyList(facultyData);
                }
            } catch (error) {
                console.error("Error fetching faculty:", error);
                setFacultyList(facultyData);
            }
        };
        fetchFaculty();
    }, []);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="text-center mb-16">
                <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Distinguished Faculty</h1>
                <p className="text-gray-600 max-w-2xl mx-auto">
                    Learn from the best minds in the industry. Our faculty members bring years of academic and corporate experience.
                </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {facultyList.map((member) => (
                    <div key={member.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all border border-gray-100 group">
                        <div className="h-64 overflow-hidden relative">
                            <img
                                src={member.image}
                                alt={member.name}
                                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-6">
                                <div className="flex gap-4 text-white">
                                    <a href="#" className="p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/40 transition-colors"><Linkedin size={20} /></a>
                                    <a href="#" className="p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/40 transition-colors"><Mail size={20} /></a>
                                </div>
                            </div>
                        </div>
                        <div className="p-6 text-center">
                            <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                            <p className="text-blue-600 font-medium mb-3">{member.position}</p>

                            <div className="border-t border-gray-100 pt-4 mt-4 space-y-2 text-sm text-gray-600">
                                <p><span className="font-semibold text-gray-900">Qualification:</span> {member.qualification}</p>
                                <p><span className="font-semibold text-gray-900">Experience:</span> {member.experience}</p>
                            </div>
                        </div>
                    </div>
                ))}

                {/* Placeholder for more faculty */}
                <div className="bg-gray-50 rounded-2xl flex flex-col items-center justify-center p-8 border-2 border-dashed border-gray-200 text-center min-h-[400px]">
                    <div className="text-gray-400 mb-4">
                        <span className="text-6xl">+</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Join Our Team</h3>
                    <p className="text-gray-500 mb-6">We are always looking for experienced educators.</p>
                    <button className="text-blue-600 font-semibold hover:underline">View Openings</button>
                </div>
            </div>
        </div>
    );
};

export default Faculty;
