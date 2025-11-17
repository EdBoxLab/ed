'use client';
import React from 'react';
import { useAuth } from '../../lib/auth/AuthContext';
import { ProjectCard } from '../../components/ProjectCard';
import { SAMPLE_PROJECTS } from '../../lib/constants';
import Link from 'next/link';

const Dashboard: React.FC = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="flex justify-center items-center h-full">Loading...</div>;
  }

  return (
    <div className="p-8 bg-slate-50 dark:bg-slate-900 min-h-full">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-2">
            Welcome, {user ? user.displayName || 'Coder' : 'Guest'}!
          </h1>
          <p className="text-lg text-slate-500 dark:text-slate-400">
            Here's a quick overview of your world. Ready to dive back in?
          </p>
        </div>

        {/* Quick Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md">
            <h3 className="font-bold text-slate-700 dark:text-slate-300">Projects</h3>
            <p className="text-3xl font-bold text-indigo-600 dark:text-indigo-400 mt-2">12</p>
          </div>
          <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md">
            <h3 className="font-bold text-slate-700 dark:text-slate-300">Courses</h3>
            <p className="text-3xl font-bold text-indigo-600 dark:text-indigo-400 mt-2">3</p>
          </div>
          <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md">
            <h3 className="font-bold text-slate-700 dark:text-slate-300">Achievements</h3>
            <p className="text-3xl font-bold text-indigo-600 dark:text-indigo-400 mt-2">27</p>
          </div>
           <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md flex flex-col justify-center items-center text-center">
            <Link href="/ide" className="font-bold text-indigo-600 dark:text-indigo-400 hover:underline">
              Launch IDE
            </Link>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Jump into the coding environment.</p>
          </div>
        </div>

        {/* Recent Projects Section */}
        <div>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">Recent Projects</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {SAMPLE_PROJECTS.slice(0, 3).map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>

        {/* Call to Action for Courses */}
        <div className="mt-16 text-center">
           <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Continue Learning</h2>
           <p className="text-slate-500 dark:text-slate-400 mb-6">You are halfway through your 'Intro to Web Dev' course.</p>
           <Link href="/courses/intro-to-web-dev" className="bg-indigo-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-indigo-700 transition-all duration-300">
             Resume Course
           </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
