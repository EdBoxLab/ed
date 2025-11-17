'use client';

import React from 'react';
import { useRouter } from 'next/navigation';

// Mock data for discoverable courses
const mockCourses = [
    {
        id: '1',
        title: 'Introduction to Python',
        creator: 'CodeWizard',
        category: 'Programming',
        difficulty: 'Beginner',
        rating: 4.8,
        cover: '/path/to/python-cover.jpg', // We will replace this with actual paths
    },
    {
        id: '2',
        title: 'The Science of Well-being',
        creator: 'Dr. Happy',
        category: 'Psychology',
        difficulty: 'All Levels',
        rating: 4.9,
        cover: '/path/to/wellbeing-cover.jpg',
    },
    {
        id: '3',
        title: 'Financial Markets 101',
        creator: 'MoneyMaven',
        category: 'Finance',
        difficulty: 'Intermediate',
        rating: 4.7,
        cover: '/path/to/finance-cover.jpg',
    },
];

const CourseCard = ({ course, onSelect }: { course: any, onSelect: (id: string) => void }) => (
    <div 
        className="bg-gray-800 rounded-2xl overflow-hidden border border-gray-700 hover:border-blue-500 transition-all cursor-pointer"
        onClick={() => onSelect(course.id)}
    >
        {/* <img src={course.cover} alt={course.title} className="w-full h-40 object-cover" /> */}
        <div className="w-full h-40 bg-blue-500 flex items-center justify-center font-bold text-xl">{course.title.split(' ')[0]}</div>
        <div className="p-5">
            <div className="text-sm text-blue-400 font-semibold">{course.category}</div>
            <h3 className="text-lg font-bold mt-1">{course.title}</h3>
            <p className="text-gray-400 text-sm mt-1">By {course.creator}</p>
            <div className="flex justify-between items-center mt-4">
                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${course.difficulty === 'Beginner' ? 'bg-green-600/20 text-green-300' : 'bg-yellow-600/20 text-yellow-300'}`}>
                    {course.difficulty}
                </span>
                <span className="text-yellow-400 font-bold">⭐ {course.rating}</span>
            </div>
        </div>
    </div>
);

export default function DiscoverPage() {
    const router = useRouter();

    const handleSelectCourse = (courseId: string) => {
        // Navigate to a dynamic course player page
        router.push(`/courses/${courseId}`);
    };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
            <h1 className="text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">
                Discover Courses
            </h1>
            <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
                Explore a universe of knowledge, crafted by experts and the community.
            </p>
        </div>

        {/* Search and Filter bar could go here */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {mockCourses.map(course => (
                <CourseCard key={course.id} course={course} onSelect={handleSelectCourse} />
            ))}
        </div>
      </div>
    </div>
  );
}
