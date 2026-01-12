import bankingImg from '../assets/banking.png';
import financialPlannerImg from '../assets/financial_planner.png';

export const categories = [
    { id: 'banking', name: 'Banking', image: 'https://images.unsplash.com/photo-1601597111158-2fceff2926d2?auto=format&fit=crop&q=80&w=800' },
    { id: 'finance', name: 'Finance', image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=800' },
    { id: 'management', name: 'Management', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800' },
    { id: 'professional', name: 'Professional Courses', image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800' },
];

export const courses = [
    {
        id: 1,
        title: 'Diploma in Banking & Finance',
        category: 'banking',
        shortDescription: 'Comprehensive course covering modern banking operations and financial analysis.',
        description: 'This diploma program is designed to providestudents with a solid foundation in banking and finance. It covers key topics such as retail banking, corporate banking, financial markets, and risk management.',
        duration: '12 Months',
        fees: '₹45,000',
        mode: 'Hybrid',
        image: bankingImg,
        syllabusUrl: '#'
    },
    {
        id: 2,
        title: 'Certified Financial Planner (CFP)',
        category: 'finance',
        shortDescription: 'Become a certified expert in financial planning, investment, and wealth management.',
        description: 'The CFP certification is a globally recognized mark of excellence in financial planning. This course prepares you for the certification exam and a career as a financial advisor.',
        duration: '6 Months',
        fees: '₹35,000',
        mode: 'Online',
        image: financialPlannerImg,
        syllabusUrl: '#'
    },
    {
        id: 3,
        title: 'MBA in Business Administration',
        category: 'management',
        shortDescription: 'Master the art of business management with our extensive MBA program.',
        description: 'Our MBA program focuses on developing leadership skills, strategic thinking, and business acumen. Specializations available in Marketing, HR, and Operations.',
        duration: '2 Years',
        fees: '₹2,50,000',
        mode: 'Offline',
        image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800',
        syllabusUrl: '#'
    },
    {
        id: 4,
        title: 'Digital Marketing Specialist',
        category: 'professional',
        shortDescription: 'Learn SEO, SEM, SMM, and Content Marketing to excel in the digital world.',
        description: 'This course covers all aspects of digital marketing, from search engine optimization to social media strategy. Perfect for aspiring marketers and entrepreneurs.',
        duration: '3 Months',
        fees: '₹20,000',
        mode: 'Online',
        image: 'https://images.unsplash.com/photo-1533750516457-a7f992034fec?auto=format&fit=crop&q=80&w=800',
        syllabusUrl: '#'
    },
    {
        id: 5,
        title: 'Python Programming Masterclass',
        category: 'professional',
        shortDescription: 'Master Python from scratch and build real-world applications.',
        description: 'Comprehensive Python course covering basics to advanced topics including data structures, algorithms, and web development with Django/Flask.',
        duration: '4 Months',
        fees: '₹25,000',
        mode: 'Online',
        image: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&q=80&w=800',
        syllabusUrl: '#'
    },
    {
        id: 6,
        title: 'Cyber Security Essentials',
        category: 'professional',
        shortDescription: 'Learn to protect systems and networks from digital attacks.',
        description: 'Deep dive into network security, ethical hacking, cryptography, and security protocols to become a certified Cyber Security Analyst.',
        duration: '6 Months',
        fees: '₹40,000',
        mode: 'Hybrid',
        image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800',
        syllabusUrl: '#'
    }
];

export const faculty = [
    {
        id: 1,
        name: 'Dr. Rajesh Kumar',
        position: 'Dean of Finance',
        qualification: 'Ph.D. in Finance, MBA',
        experience: '15+ Years',
        image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 2,
        name: 'Prof. Anita Desai',
        position: 'Senior Lecturer, Management',
        qualification: 'MBA (IIM), Ph.D.',
        experience: '12 Years',
        image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 3,
        name: 'Prof. Ganesh',
        position: 'Head of Technology',
        qualification: 'M.Tech (CS), CISSP',
        experience: '18 Years',
        image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800'
    }
];

export const testimonials = [
    {
        id: 1,
        name: 'Suresh Raina',
        course: 'Diploma in Banking',
        text: 'The practical approach to learning at Jay Dee Institute helped me crack my bank exams in the first attempt.',
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200'
    },
    {
        id: 2,
        name: 'Priya Sharma',
        course: 'Digital Marketing',
        text: 'Great faculty and supportive environment. I started my own agency after completing the course.',
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200'
    }
];
