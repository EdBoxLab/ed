'use client';

import React from 'react';
import Link from 'next/link';

const FeatureCard = ({ title, description, href }: { title: string, description: string, href?: string }) => {
    const content = (
        <div className="feature-placeholder">
            <h2>{title}</h2>
            <p>{description}</p>
        </div>
    );

    if (href) {
        return <Link href={href} passHref>{content}</Link>;
    }
    return content;
};


export default function SocialPage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <style jsx>{`
        .feature-placeholder {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          padding: 24px;
          text-align: center;
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: center;
          transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
        }
        .feature-placeholder:hover {
            transform: translateY(-5px);
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
        }
        .feature-placeholder h2 {
            font-size: 1.5rem;
            font-weight: bold;
            margin-bottom: 8px;
            color: #A78BFA; // A nice purple color
        }
        a {
            text-decoration: none;
            color: inherit;
        }
      `}</style>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
             Socials
          </h1>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
            Learn together, compete for glory, and share your favorite moments. Welcome to the social side of learning.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard 
                title="Study Circles" 
                description="Small, invite-only learning squads." 
                href="/socials/study-circles"
            />
            <FeatureCard 
                title="Genie Moments" 
                description="Shareable reactions, roasts, and stickers from Genie." 
                href="/socials/genie-moments"
            />
            <FeatureCard 
                title="Creator Profiles" 
                description="Follow your favorite creators." 
                href="/socials/creator-profiles"
            />
            <FeatureCard 
                title="Content Remix" 
                description="Remix flashcards and quizzes." 
                href="/socials/content-remix"
            />
            <FeatureCard 
                title="Leaderboards" 
                description="Compete on streaks and XP." 
                href="/socials/leaderboards"
            />
            <FeatureCard 
                title="Referrals" 
                description="Invite friends to earn rewards." 
                href="/socials/referrals"
            />
        </div>
      </div>
    </div>
  );
}
