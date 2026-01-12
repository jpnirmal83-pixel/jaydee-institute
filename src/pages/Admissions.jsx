import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { courses as initialCourses } from '../data/mockData';
import { CheckCircle, AlertCircle, Upload, RotateCcw, Eye, Trash2, FileText, Image as ImageIcon, RefreshCw } from 'lucide-react';
import { api } from '../services/api';

const statesData = {
    'Maharashtra': ['Mumbai', 'Pune', 'Nagpur', 'Nashik'],
    'Karnataka': ['Bangalore', 'Mysore', 'Hubli', 'Mangalore'],
    'Delhi': ['New Delhi', 'North Delhi', 'South Delhi'],
    'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai'],
    'Telangana': ['Hyderabad', 'Warangal'],
    'Kerala': ['Thiruvananthapuram', 'Kochi', 'Kozhikode']
};

const Admissions = () => {
    const { register, handleSubmit, formState: { errors }, reset, watch } = useForm();
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [submittedId, setSubmittedId] = useState(null);
    const [availableCourses, setAvailableCourses] = useState([]);
    const [selectedFile, setSelectedFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);

    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const courses = await api.getCourses();
                setAvailableCourses(courses);
            } catch (error) {
                console.error("Error fetching courses:", error);
                setAvailableCourses(initialCourses); // Fallback
            }
        };
        fetchCourses();
    }, []);

    const selectedState = watch("state");
    const cities = selectedState ? statesData[selectedState] : [];

    const generateId = () => {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        let result = '';
        for (let i = 0; i < 5; i++) {
            result += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return result;
    };

    const convertToBase64 = (file) => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result);
            reader.onerror = error => reject(error);
        });
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setSelectedFile(file);
            const url = URL.createObjectURL(file);
            setPreviewUrl(url);
        }
    };

    const handleRemoveFile = () => {
        setSelectedFile(null);
        setPreviewUrl(null);
    };

    const onSubmit = async (data) => {
        // Generate ID
        const applicationId = generateId();

        let fileData = null;
        if (selectedFile) {
            try {
                fileData = await convertToBase64(selectedFile);
            } catch (error) {
                console.error("Error converting file:", error);
                alert("Failed to process the uploaded file.");
                return;
            }
        }

        // Create Application Object
        const newApplication = {
            id: applicationId,
            ...data,
            document: fileData,
            documentName: selectedFile ? selectedFile.name : null,
            documentType: selectedFile ? selectedFile.type : null,
            submittedAt: new Date().toISOString(),
        };

        try {
            await api.submitAdmission(newApplication);
            console.log('Application Saved:', newApplication);
            setSubmittedId(applicationId);
            setIsSubmitted(true);
            reset();
            setSelectedFile(null);
            setPreviewUrl(null);
        } catch (error) {
            console.error("Error submitting application:", error);
            alert("Failed to submit application. Please try again.");
        }
    };

    if (isSubmitted) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center px-4">
                <div className="text-center max-w-lg">
                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle size={40} />
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">Application Submitted!</h2>
                    <p className="text-lg font-mono font-bold text-blue-600 bg-blue-50 py-2 px-4 rounded-lg inline-block mb-4">
                        ID: {submittedId}
                    </p>
                    <p className="text-gray-600 mb-8">
                        Thank you for applying to Jay Dee Institute. Please save your Application ID for future reference.
                    </p>
                    <button
                        onClick={() => setIsSubmitted(false)}
                        className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                    >
                        Submit Another Application
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center mb-10">
                <h1 className="text-3xl font-bold text-gray-900 mb-3">Online Admission Application</h1>
                <p className="text-gray-600">Fill out the form below to apply for your desired course.</p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    {/* Personal Info */}
                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                            <input
                                {...register("fullName", { required: "Full name is required" })}
                                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none ${errors.fullName ? 'border-red-500' : 'border-gray-300'}`}
                                placeholder="John Doe"
                            />
                            {errors.fullName && <span className="text-xs text-red-500 mt-1">{errors.fullName.message}</span>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                            <input
                                type="email"
                                {...register("email", {
                                    required: "Email is required",
                                    pattern: { value: /^\S+@\S+$/i, message: "Invalid email format" }
                                })}
                                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
                                placeholder="john@example.com"
                            />
                            {errors.email && <span className="text-xs text-red-500 mt-1">{errors.email.message}</span>}
                        </div>
                    </div>

                    {/* Account Security */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Create Password <span className="text-xs text-gray-500 font-normal">(For Student Login)</span></label>
                        <input
                            type="password"
                            {...register("password", {
                                required: "Password is required for student login",
                                minLength: { value: 6, message: "Password must be at least 6 characters" }
                            })}
                            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none ${errors.password ? 'border-red-500' : 'border-gray-300'}`}
                            placeholder="Create a secure password"
                        />
                        {errors.password && <span className="text-xs text-red-500 mt-1">{errors.password.message}</span>}
                    </div>

                    {/* Parents Info */}
                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Father's Name</label>
                            <input
                                {...register("fatherName", { required: "Father's name is required" })}
                                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none ${errors.fatherName ? 'border-red-500' : 'border-gray-300'}`}
                                placeholder="Father's Name"
                            />
                            {errors.fatherName && <span className="text-xs text-red-500 mt-1">{errors.fatherName.message}</span>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Mother's Name</label>
                            <input
                                {...register("motherName", { required: "Mother's name is required" })}
                                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none ${errors.motherName ? 'border-red-500' : 'border-gray-300'}`}
                                placeholder="Mother's Name"
                            />
                            {errors.motherName && <span className="text-xs text-red-500 mt-1">{errors.motherName.message}</span>}
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                            <input
                                type="tel"
                                {...register("phone", {
                                    required: "Phone number is required",
                                    minLength: { value: 10, message: "Must be at least 10 digits" }
                                })}
                                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none ${errors.phone ? 'border-red-500' : 'border-gray-300'}`}
                                placeholder="+91 9876543210"
                            />
                            {errors.phone && <span className="text-xs text-red-500 mt-1">{errors.phone.message}</span>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
                            <input
                                type="date"
                                {...register("dob", { required: "Date of birth is required" })}
                                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none ${errors.dob ? 'border-red-500' : 'border-gray-300'}`}
                            />
                            {errors.dob && <span className="text-xs text-red-500 mt-1">{errors.dob.message}</span>}
                        </div>
                    </div>

                    {/* Address - State & City */}
                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
                            <select
                                {...register("state", { required: "State is required" })}
                                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none ${errors.state ? 'border-red-500' : 'border-gray-300'}`}
                            >
                                <option value="">-- Select State --</option>
                                {Object.keys(statesData).map(state => (
                                    <option key={state} value={state}>{state}</option>
                                ))}
                            </select>
                            {errors.state && <span className="text-xs text-red-500 mt-1">{errors.state.message}</span>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                            <select
                                {...register("city", { required: "City is required" })}
                                disabled={!selectedState}
                                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none ${errors.city ? 'border-red-500' : 'border-gray-300'} ${!selectedState ? 'bg-gray-100 cursor-not-allowed' : ''}`}
                            >
                                <option value="">-- Select City --</option>
                                {cities.map(city => (
                                    <option key={city} value={city}>{city}</option>
                                ))}
                            </select>
                            {errors.city && <span className="text-xs text-red-500 mt-1">{errors.city.message}</span>}
                        </div>
                    </div>

                    {/* Academic Info */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Select Course</label>
                        <select
                            {...register("course", { required: "Please select a course" })}
                            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none ${errors.course ? 'border-red-500' : 'border-gray-300'}`}
                        >
                            <option value="">-- Select a Course --</option>
                            {availableCourses.map(course => (
                                <option key={course.id} value={course.title}>{course.title} ({course.mode})</option>
                            ))}
                        </select>
                        {errors.course && <span className="text-xs text-red-500 mt-1">{errors.course.message}</span>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Highest Qualification</label>
                        <input
                            {...register("qualification", { required: "Qualification is required" })}
                            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none ${errors.qualification ? 'border-red-500' : 'border-gray-300'}`}
                            placeholder="e.g. B.Com, 12th Standard"
                        />
                        {errors.qualification && <span className="text-xs text-red-500 mt-1">{errors.qualification.message}</span>}
                    </div>

                    {/* Document Upload */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Detailed Documents</label>
                        {!selectedFile ? (
                            <div className="relative border-2 border-dashed border-gray-300 rounded-lg p-6 bg-gray-50 text-center hover:bg-gray-100 transition-colors">
                                <input
                                    type="file"
                                    id="file-upload"
                                    onChange={handleFileChange}
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                    accept=".pdf,.jpg,.jpeg,.png"
                                />
                                <div className="flex flex-col items-center pointer-events-none">
                                    <Upload className="text-gray-400 mb-2" size={32} />
                                    <span className="text-sm font-medium text-gray-600">Click to Upload Documents</span>
                                    <span className="text-xs text-gray-400 mt-1">PDF, JPG up to 5MB</span>
                                </div>
                            </div>
                        ) : (
                            <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-blue-600 shadow-sm">
                                        {selectedFile.type.includes('image') ? <ImageIcon size={20} /> : <FileText size={20} />}
                                    </div>
                                    <div className="overflow-hidden">
                                        <p className="text-sm font-medium text-gray-900 truncate max-w-[200px]">{selectedFile.name}</p>
                                        <p className="text-xs text-gray-500">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <a
                                        href={previewUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="p-2 text-gray-500 hover:text-blue-600 hover:bg-white rounded-full transition-colors"
                                        title="View Document"
                                    >
                                        <Eye size={18} />
                                    </a>
                                    <button
                                        type="button"
                                        onClick={handleRemoveFile}
                                        className="p-2 text-gray-500 hover:text-red-500 hover:bg-white rounded-full transition-colors"
                                        title="Delete File"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="flex gap-4">
                        <button
                            type="button"
                            onClick={() => {
                                reset();
                                handleRemoveFile();
                            }}
                            className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-lg font-bold text-lg hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
                        >
                            <RotateCcw size={20} />
                            Reset
                        </button>
                        <button
                            type="submit"
                            className="flex-[2] bg-blue-600 text-white py-3 rounded-lg font-bold text-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20"
                        >
                            Submit Application
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Admissions;
