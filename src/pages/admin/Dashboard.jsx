import React, { useState, useEffect } from 'react';
import { Users, BookOpen, MessageSquare, TrendingUp, Download, Filter, Trash2, Edit, CheckCircle, Save, X, Plus, GraduationCap } from 'lucide-react';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';
import { api } from '../../services/api';
// import { courses as initialCourses, faculty as initialFaculty } from '../../data/mockData'; // No longer needed for logic, but might be used if API fails or for other things. Keeping commented or removed.

const Dashboard = () => {
    const [admissions, setAdmissions] = useState([]);
    const [facultyList, setFacultyList] = useState([]);
    const [filter, setFilter] = useState('all');
    const [editingId, setEditingId] = useState(null);
    const [editForm, setEditForm] = useState({});

    // Faculty Editing States
    const [editingFacultyId, setEditingFacultyId] = useState(null);
    const [editFacultyForm, setEditFacultyForm] = useState({});

    // Modal States
    const [showCourseModal, setShowCourseModal] = useState(false);
    const [showFacultyModal, setShowFacultyModal] = useState(false);

    // Form States
    const [newCourse, setNewCourse] = useState({
        title: '', category: 'management', duration: '', fees: '', mode: 'Offline', description: '', image: ''
    });
    const [newFaculty, setNewFaculty] = useState({
        name: '', position: '', qualification: '', experience: '', email: '', mobile: '', image: ''
    });

    const fetchData = async () => {
        try {
            const [admissionsData, facultyData] = await Promise.all([
                api.getAdmissions(),
                api.getFaculty()
            ]);
            setAdmissions(admissionsData);
            setFacultyList(facultyData);
        } catch (error) {
            console.error("Error fetching dashboard data:", error);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const saveAdmissions = (updatedAdmissions) => {
        setAdmissions(updatedAdmissions);
        // localStorage.setItem('admissions', JSON.stringify(updatedAdmissions));
        // Note: Individual updates should call API. This helper might be redundant or needs to be purely state update.
    };

    const courseImages = [
        'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800'
    ];

    const facultyImages = [
        'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800'
    ];

    const getRandomImage = (images) => images[Math.floor(Math.random() * images.length)];

    const handleAddCourse = async (e) => {
        e.preventDefault();
        try {
            await api.addCourse({
                ...newCourse,
                image: newCourse.image || getRandomImage(courseImages)
            });
            setShowCourseModal(false);
            setNewCourse({ title: '', category: 'management', duration: '', fees: '', mode: 'Offline', description: '', image: '' });
            alert('Course Added Successfully!');
            // Ideally re-fetch or update state locally? Courses not displayed on this page, but if they were we'd need to update.
        } catch (error) {
            console.error("Error adding course:", error);
            alert("Failed to add course");
        }
    };

    const handleAddFaculty = async (e) => {
        e.preventDefault();
        try {
            const facultyData = {
                ...newFaculty,
                image: newFaculty.image || getRandomImage(facultyImages)
            };
            await api.addFaculty(facultyData);
            setShowFacultyModal(false);
            setNewFaculty({ name: '', position: '', qualification: '', experience: '', email: '', mobile: '', image: '' });
            alert('Faculty Member Added Successfully!');
            fetchData(); // Refresh list
        } catch (error) {
            console.error("Error adding faculty:", error);
        }
    };

    const handleDeleteFaculty = async (id) => {
        if (window.confirm('Are you sure you want to remove this faculty member?')) {
            try {
                await api.deleteFaculty(id);
                fetchData();
            } catch (error) {
                console.error("Error deleting faculty:", error);
            }
        }
    };

    const startEditFaculty = (member) => {
        setEditingFacultyId(member.id);
        setEditFacultyForm({ ...member });
    };

    const cancelEditFaculty = () => {
        setEditingFacultyId(null);
        setEditFacultyForm({});
    };

    const saveEditFaculty = async () => {
        try {
            await api.updateFaculty(editingFacultyId, editFacultyForm);
            setEditingFacultyId(null);
            setEditFacultyForm({});
            fetchData();
        } catch (error) {
            console.error("Error updating faculty:", error);
        }
    };

    // ... existing handleApprove, handleDelete, etc. ...

    const handleApprove = async (id) => {
        if (window.confirm('Are you sure you want to approve this application?')) {
            try {
                await api.updateAdmissionStatus(id, 'Accepted');
                fetchData();
            } catch (error) {
                console.error("Error approving admission:", error);
            }
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this application? This action cannot be undone.')) {
            try {
                await api.deleteAdmission(id);
                fetchData();
            } catch (error) {
                console.error("Error deleting admission:", error);
            }
        }
    };

    const startEdit = (app) => {
        setEditingId(app.id);
        setEditForm({ ...app });
    };

    const cancelEdit = () => {
        setEditingId(null);
        setEditForm({});
    };

    const saveEdit = async () => {
        try {
            await api.updateAdmission(editingId, editForm);
            setEditingId(null);
            fetchData();
        } catch (error) {
            console.error("Error updating admission:", error);
        }
    };

    const filterData = () => {
        const now = new Date();
        return admissions.filter(app => {
            const appDate = new Date(app.submittedAt);
            if (filter === 'daily') {
                return appDate.toDateString() === now.toDateString();
            }
            if (filter === 'weekly') {
                const pastDate = new Date();
                pastDate.setDate(now.getDate() - 7);
                return appDate >= pastDate;
            }
            if (filter === 'monthly') {
                const pastDate = new Date();
                pastDate.setDate(now.getDate() - 30);
                return appDate >= pastDate;
            }
            return true;
        });
    };

    const filteredAdmissions = filterData();

    const downloadPDF = () => {
        const doc = new jsPDF();
        doc.text(`Admissions Report (${filter.toUpperCase()})`, 14, 15);

        const tableColumn = ["ID", "Name", "Course", "Phone", "Email", "City", "Date", "Status"];
        const tableRows = [];

        filteredAdmissions.forEach(app => {
            const appData = [
                app.id,
                app.fullName,
                app.course,
                app.phone,
                app.email,
                app.city,
                new Date(app.submittedAt).toLocaleDateString(),
                app.status
            ];
            tableRows.push(appData);
        });

        autoTable(doc, {
            head: [tableColumn],
            body: tableRows,
            startY: 20,
        });

        doc.save(`admissions_report_${filter}.pdf`);
    };

    const downloadExcel = () => {
        const worksheet = XLSX.utils.json_to_sheet(filteredAdmissions.map(app => ({
            "ID": app.id,
            "Full Name": app.fullName,
            "Father Name": app.fatherName,
            "Mother Name": app.motherName,
            "Course": app.course,
            "Email": app.email,
            "Phone": app.phone,
            "State": app.state,
            "City": app.city,
            "Date": new Date(app.submittedAt).toLocaleString(),
            "Status": app.status
        })));

        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Admissions");
        XLSX.writeFile(workbook, `admissions_report_${filter}.xlsx`);
    };

    const stats = [
        { label: 'Total Students', value: '1,234', icon: Users, color: 'bg-blue-500', trend: '+12%' },
        { label: 'Total Courses', value: '24', icon: BookOpen, color: 'bg-green-500', trend: '+2' },
        { label: 'New Enquiries', value: '56', icon: MessageSquare, color: 'bg-purple-500', trend: '+15%' },
        { label: 'Applications', value: admissions.length, icon: TrendingUp, color: 'bg-orange-500', trend: 'Live' },
    ];

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
                <div className="flex gap-3">
                    <button
                        onClick={() => setShowCourseModal(true)}
                        className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-sm"
                    >
                        <Plus size={18} /> Add Course
                    </button>
                    <button
                        onClick={() => setShowFacultyModal(true)}
                        className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-purple-700 transition-colors shadow-sm"
                    >
                        <Plus size={18} /> Add Faculty
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, idx) => (
                    <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-500 mb-1">{stat.label}</p>
                            <h2 className="text-2xl font-bold text-gray-900">{stat.value}</h2>
                            <span className="text-xs font-medium text-green-600 flex items-center mt-1">
                                {stat.trend}
                            </span>
                        </div>
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-white ${stat.color}`}>
                            <stat.icon size={24} />
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid lg:grid-cols-1 gap-6">
                {/* Admissions Table with Actions */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                        <h2 className="text-lg font-bold text-gray-900">Admission Applications</h2>

                        <div className="flex items-center gap-3">
                            <div className="flex items-center bg-gray-100 rounded-lg p-1">
                                {['all', 'daily', 'weekly', 'monthly'].map(f => (
                                    <button
                                        key={f}
                                        onClick={() => setFilter(f)}
                                        className={`px-3 py-1.5 text-sm font-medium rounded-md capitalize transition-all ${filter === f ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                                            }`}
                                    >
                                        {f}
                                    </button>
                                ))}
                            </div>

                            <div className="flex gap-2">
                                <button
                                    onClick={downloadExcel}
                                    className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 transition-colors"
                                >
                                    <Download size={16} /> Excel
                                </button>
                                <button
                                    onClick={downloadPDF}
                                    className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors"
                                >
                                    <Download size={16} /> PDF
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
                                <tr>
                                    <th className="px-4 py-3 rounded-l-lg">ID</th>
                                    <th className="px-4 py-3">Name</th>
                                    <th className="px-4 py-3">Course</th>
                                    <th className="px-4 py-3">Phone</th>
                                    <th className="px-4 py-3">Date</th>
                                    <th className="px-4 py-3">Status</th>
                                    <th className="px-4 py-3 rounded-r-lg">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {filteredAdmissions.length > 0 ? (
                                    filteredAdmissions.map((row, i) => (
                                        <tr key={i} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-4 py-3 font-mono text-gray-500">{row.id}</td>

                                            <td className="px-4 py-3 font-medium text-gray-900">
                                                {editingId === row.id ? (
                                                    <input
                                                        value={editForm.fullName}
                                                        onChange={(e) => setEditForm({ ...editForm, fullName: e.target.value })}
                                                        className="border rounded px-2 py-1 w-full text-sm"
                                                    />
                                                ) : (
                                                    <div>
                                                        <div>{row.fullName}</div>
                                                        <div className="text-xs text-gray-400">{row.email}</div>
                                                    </div>
                                                )}
                                            </td>

                                            <td className="px-4 py-3 text-gray-600">
                                                {editingId === row.id ? (
                                                    <input
                                                        value={editForm.course}
                                                        onChange={(e) => setEditForm({ ...editForm, course: e.target.value })}
                                                        className="border rounded px-2 py-1 w-full text-sm"
                                                    />
                                                ) : row.course}
                                            </td>

                                            <td className="px-4 py-3 text-gray-500">
                                                {editingId === row.id ? (
                                                    <input
                                                        value={editForm.phone}
                                                        onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                                                        className="border rounded px-2 py-1 w-full text-sm"
                                                    />
                                                ) : row.phone}
                                            </td>

                                            <td className="px-4 py-3 text-gray-500">
                                                {new Date(row.submittedAt).toLocaleDateString()}
                                            </td>

                                            <td className="px-4 py-3">
                                                {editingId === row.id ? (
                                                    <select
                                                        value={editForm.status}
                                                        onChange={(e) => setEditForm({ ...editForm, status: e.target.value })}
                                                        className="border rounded px-2 py-1 text-sm bg-white"
                                                    >
                                                        <option value="Pending">Pending</option>
                                                        <option value="Reviewed">Reviewed</option>
                                                        <option value="Accepted">Accepted</option>
                                                        <option value="Rejected">Rejected</option>
                                                    </select>
                                                ) : (
                                                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${row.status === 'Accepted' ? 'bg-green-100 text-green-600' :
                                                        row.status === 'Rejected' ? 'bg-red-100 text-red-600' :
                                                            'bg-yellow-100 text-yellow-600'
                                                        }`}>
                                                        {row.status}
                                                    </span>
                                                )}
                                            </td>

                                            <td className="px-4 py-3">
                                                <div className="flex items-center gap-2">
                                                    {editingId === row.id ? (
                                                        <>
                                                            <button title="Save" onClick={saveEdit} className="text-green-600 hover:text-green-800 p-1">
                                                                <Save size={18} />
                                                            </button>
                                                            <button title="Cancel" onClick={cancelEdit} className="text-gray-500 hover:text-gray-700 p-1">
                                                                <X size={18} />
                                                            </button>
                                                        </>
                                                    ) : (
                                                        <>
                                                            <button
                                                                title="Approve"
                                                                onClick={() => handleApprove(row.id)}
                                                                className="text-green-600 hover:text-green-800 p-1 hover:bg-green-50 rounded"
                                                            >
                                                                <CheckCircle size={18} />
                                                            </button>
                                                            <button
                                                                title="Edit"
                                                                onClick={() => startEdit(row)}
                                                                className="text-blue-600 hover:text-blue-800 p-1 hover:bg-blue-50 rounded"
                                                            >
                                                                <Edit size={18} />
                                                            </button>
                                                            <button
                                                                title="Delete"
                                                                onClick={() => handleDelete(row.id)}
                                                                className="text-red-500 hover:text-red-700 p-1 hover:bg-red-50 rounded"
                                                            >
                                                                <Trash2 size={18} />
                                                            </button>
                                                        </>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="7" className="px-4 py-8 text-center text-gray-500">
                                            No applications found for {filter} filter.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Faculty Management Section */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h2 className="text-lg font-bold text-gray-900 mb-6">Faculty Management</h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
                            <tr>
                                <th className="px-4 py-3 rounded-l-lg">Name</th>
                                <th className="px-4 py-3">Position</th>
                                <th className="px-4 py-3">Qualification</th>
                                <th className="px-4 py-3">Experience</th>
                                <th className="px-4 py-3 rounded-r-lg">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {facultyList.length > 0 ? (
                                facultyList.map((member) => (
                                    <tr key={member.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-4 py-3 font-medium text-gray-900">
                                            {editingFacultyId === member.id ? (
                                                <div className="space-y-2">
                                                    <input
                                                        value={editFacultyForm.name}
                                                        onChange={(e) => setEditFacultyForm({ ...editFacultyForm, name: e.target.value })}
                                                        className="border rounded px-2 py-1 w-full text-sm"
                                                        placeholder="Name"
                                                    />
                                                    <input
                                                        value={editFacultyForm.email}
                                                        onChange={(e) => setEditFacultyForm({ ...editFacultyForm, email: e.target.value })}
                                                        className="border rounded px-2 py-1 w-full text-sm"
                                                        placeholder="Email"
                                                    />
                                                </div>
                                            ) : (
                                                <div className="flex items-center gap-3">
                                                    <img src={member.image} alt={member.name} className="w-8 h-8 rounded-full object-cover" />
                                                    <div>
                                                        <div>{member.name}</div>
                                                        <div className="text-xs text-gray-400">{member.email}</div>
                                                    </div>
                                                </div>
                                            )}
                                        </td>
                                        <td className="px-4 py-3 text-gray-600">
                                            {editingFacultyId === member.id ? (
                                                <input
                                                    value={editFacultyForm.position}
                                                    onChange={(e) => setEditFacultyForm({ ...editFacultyForm, position: e.target.value })}
                                                    className="border rounded px-2 py-1 w-full text-sm"
                                                />
                                            ) : member.position}
                                        </td>
                                        <td className="px-4 py-3 text-gray-500">
                                            {editingFacultyId === member.id ? (
                                                <input
                                                    value={editFacultyForm.qualification}
                                                    onChange={(e) => setEditFacultyForm({ ...editFacultyForm, qualification: e.target.value })}
                                                    className="border rounded px-2 py-1 w-full text-sm"
                                                />
                                            ) : member.qualification}
                                        </td>
                                        <td className="px-4 py-3 text-gray-500">
                                            {editingFacultyId === member.id ? (
                                                <input
                                                    value={editFacultyForm.experience}
                                                    onChange={(e) => setEditFacultyForm({ ...editFacultyForm, experience: e.target.value })}
                                                    className="border rounded px-2 py-1 w-full text-sm"
                                                />
                                            ) : member.experience}
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className="flex items-center gap-2">
                                                {editingFacultyId === member.id ? (
                                                    <>
                                                        <button title="Save" onClick={saveEditFaculty} className="text-green-600 hover:text-green-800 p-1">
                                                            <Save size={18} />
                                                        </button>
                                                        <button title="Cancel" onClick={cancelEditFaculty} className="text-gray-500 hover:text-gray-700 p-1">
                                                            <X size={18} />
                                                        </button>
                                                    </>
                                                ) : (
                                                    <>
                                                        <button
                                                            onClick={() => startEditFaculty(member)}
                                                            className="text-blue-600 hover:text-blue-800 p-1 hover:bg-blue-50 rounded"
                                                            title="Edit Faculty"
                                                        >
                                                            <Edit size={18} />
                                                        </button>
                                                        <button
                                                            onClick={() => handleDeleteFaculty(member.id)}
                                                            className="text-red-500 hover:text-red-700 p-1 hover:bg-red-50 rounded"
                                                            title="Delete Faculty"
                                                        >
                                                            <Trash2 size={18} />
                                                        </button>
                                                    </>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5" className="px-4 py-8 text-center text-gray-500">
                                        No faculty members found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Course Modal */}
            {showCourseModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                    <div className="bg-white rounded-xl shadow-xl w-full max-w-lg overflow-hidden">
                        <div className="p-4 border-b flex justify-between items-center bg-gray-50">
                            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2"><BookOpen size={20} /> Add New Course</h3>
                            <button onClick={() => setShowCourseModal(false)} className="text-gray-500 hover:text-gray-700"><X size={20} /></button>
                        </div>
                        <form onSubmit={handleAddCourse} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Course Title</label>
                                <input required value={newCourse.title} onChange={e => setNewCourse({ ...newCourse, title: e.target.value })} className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500" placeholder="e.g. Advanced Data Science" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Duration</label>
                                    <input required value={newCourse.duration} onChange={e => setNewCourse({ ...newCourse, duration: e.target.value })} className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500" placeholder="e.g. 6 Months" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Fees</label>
                                    <input required value={newCourse.fees} onChange={e => setNewCourse({ ...newCourse, fees: e.target.value })} className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500" placeholder="e.g. ₹45,000" />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                                    <select value={newCourse.category} onChange={e => setNewCourse({ ...newCourse, category: e.target.value })} className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500">
                                        <option value="management">Management</option>
                                        <option value="banking">Banking</option>
                                        <option value="finance">Finance</option>
                                        <option value="professional">Professional</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Mode</label>
                                    <select value={newCourse.mode} onChange={e => setNewCourse({ ...newCourse, mode: e.target.value })} className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500">
                                        <option value="Online">Online</option>
                                        <option value="Offline">Offline</option>
                                        <option value="Hybrid">Hybrid</option>
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Image URL (Optional)</label>
                                <input value={newCourse.image} onChange={e => setNewCourse({ ...newCourse, image: e.target.value })} className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500" placeholder="https://..." />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                                <textarea required value={newCourse.description} onChange={e => setNewCourse({ ...newCourse, description: e.target.value })} className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500" rows="3" placeholder="Course description..." />
                            </div>
                            <div className="flex gap-3">
                                <button type="submit" className="flex-1 bg-blue-600 text-white py-2 rounded-lg font-bold hover:bg-blue-700 transition-colors">Add Course</button>
                                <button type="button" onClick={() => setNewCourse({ title: '', category: 'management', duration: '', fees: '', mode: 'Offline', description: '', image: '' })} className="flex-1 bg-gray-200 text-gray-800 py-2 rounded-lg font-bold hover:bg-gray-300 transition-colors">Reset</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Faculty Modal */}
            {showFacultyModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                    <div className="bg-white rounded-xl shadow-xl w-full max-w-lg overflow-hidden">
                        <div className="p-4 border-b flex justify-between items-center bg-gray-50">
                            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2"><GraduationCap size={20} /> Add New Faculty</h3>
                            <button onClick={() => setShowFacultyModal(false)} className="text-gray-500 hover:text-gray-700"><X size={20} /></button>
                        </div>
                        <form onSubmit={handleAddFaculty} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                                <input required value={newFaculty.name} onChange={e => setNewFaculty({ ...newFaculty, name: e.target.value })} className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500" placeholder="e.g. Dr. Sarah Smith" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Position / Role</label>
                                <input required value={newFaculty.position} onChange={e => setNewFaculty({ ...newFaculty, position: e.target.value })} className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500" placeholder="e.g. Senior Lecturer" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                    <input type="email" required value={newFaculty.email || ''} onChange={e => setNewFaculty({ ...newFaculty, email: e.target.value })} className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500" placeholder="email@example.com" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Mobile No</label>
                                    <input type="tel" required value={newFaculty.mobile || ''} onChange={e => setNewFaculty({ ...newFaculty, mobile: e.target.value })} className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500" placeholder="9876543210" />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Qualification</label>
                                    <input required value={newFaculty.qualification} onChange={e => setNewFaculty({ ...newFaculty, qualification: e.target.value })} className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500" placeholder="e.g. PhD, MBA" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Experience</label>
                                    <input required value={newFaculty.experience} onChange={e => setNewFaculty({ ...newFaculty, experience: e.target.value })} className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500" placeholder="e.g. 10 Years" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Image URL (Optional)</label>
                                <input value={newFaculty.image} onChange={e => setNewFaculty({ ...newFaculty, image: e.target.value })} className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500" placeholder="https://..." />
                            </div>
                            <div className="flex gap-3">
                                <button type="submit" className="flex-1 bg-purple-600 text-white py-2 rounded-lg font-bold hover:bg-purple-700 transition-colors">Add Faculty Member</button>
                                <button type="button" onClick={() => setNewFaculty({ name: '', position: '', qualification: '', experience: '', email: '', mobile: '', image: '' })} className="flex-1 bg-gray-200 text-gray-800 py-2 rounded-lg font-bold hover:bg-gray-300 transition-colors">Reset</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
