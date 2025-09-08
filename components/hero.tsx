'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';


import { Users, BookOpen, ArrowRight, Menu, X, ChevronDown, Star, Target, TrendingUp, Award } from 'lucide-react';

export default function Hero() {
    const router = useRouter();
  const [activeTab, setActiveTab] = useState('learner');
   const companies = [
    'Google', 'Microsoft', 'Apple', 'Amazon', 'Meta', 'Netflix', 'Adobe', 'Salesforce'
  ];

  const getStartedClick = () => {
  router.push('/learn/mentors');
};
 const exploreSkillsClick = () => {
  router.push('/learn/skills');
};

  return (
    <div>
        
      {/* Hero Section */}
            {/* Hero Section */}
      <main className="relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-15">
          <div className="text-center max-w-4xl mx-auto">
            {/* Role Toggle */}
            <div className="flex justify-center mb-12">
              <div className="bg-white/90 backdrop-blur-sm p-1 rounded-xl shadow-sm border border-gray-200">
                <button
                  onClick={() => setActiveTab('learner')}
                  className={`px-6 py-3 rounded-lg font-medium text-sm transition-all ${
                    activeTab === 'learner' 
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-sm' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  I&apos;m a Learner
                </button>
                <button
                  onClick={() => setActiveTab('mentor')}
                  className={`px-6 py-3 rounded-lg font-medium text-sm transition-all ${
                    activeTab === 'mentor' 
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-sm' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  I&apos;m a Mentor
                </button>
              </div>
            </div>

            {/* Hero Content */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-8 leading-tight">
              Build your future with{' '}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                expert guidance 
              </span>
            </h1>

            <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
              {activeTab === 'mentor' 
                ? 'Share your expertise and shape the next generation. Help learners develop crucial skills while building meaningful professional relationships.'
                : 'Connect with industry experts, develop in-demand skills, and accelerate your career growth through personalized mentorship programs.'
              }
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
              <button onClick={getStartedClick} className="w-full sm:w-auto group bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-lg font-medium text-lg hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl flex items-center justify-center">
                {activeTab === 'mentor' ? 'Start Mentoring' : 'Find Your Mentor'}
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
              <button onClick={exploreSkillsClick} className="w-full sm:w-auto border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-lg font-medium text-lg hover:border-blue-300 hover:text-blue-600 transition-all flex items-center justify-center">
                Explore Skills
                <ChevronDown className="w-5 h-5 ml-2" />
              </button>
            </div>
          </div>
        </div>
      </main>
            <section className=" bg-white/60 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-gray-600 font-medium">
              Trusted by professionals from leading organizations
            </p>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-12 opacity-50">
            {companies.map((company, index) => (
              <span key={company} className="text-xl font-semibold text-gray-400 hover:text-gray-600 transition-colors">
                {company}
              </span>
            ))}
          </div>
        </div>
      </section>
     
    </div>
  );
}
