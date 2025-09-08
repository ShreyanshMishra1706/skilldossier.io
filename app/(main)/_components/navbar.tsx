'use client'
import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { Users, BookOpen, ArrowRight, Menu, X, ChevronDown, Star, Target, TrendingUp, Award } from 'lucide-react';

export default function Navbar() {
    const router = useRouter();
      const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState('learner');
    const mentorClick = () => {
  router.push('/learn/mentors');
};
 const skillsClick = () => {
  router.push('/learn/skills');
};
 const signOutClick = () => {
  router.push('/');
};
  return (
 <div className=" bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Navigation */}
      <nav className="relative z-50 bg-white/90 backdrop-blur-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <Link href="/">
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                SkillDossier
              </span>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/learn/mentors" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                Find Mentors
              </Link>
              <Link href="/learn/skills" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                Skill Development
              </Link>
              <Link href="/#success" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                Success Stories
              </Link>
              <Link href="#about" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                About
              </Link>
            </div>

            {/* Desktop Auth Buttons */}
            <div className="hidden md:flex items-center ">
              <button onClick={signOutClick} className="text-gray-700 hover:text-blue-600 font-medium px-3 py-2 transition-colors">
                Sign Out
              </button>
              
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-700 hover:text-blue-600 p-2"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-white shadow-lg border-t">
            <div className="px-4 py-6 space-y-4">
              <Link href="/learn/mentors" className="block text-gray-700 hover:text-blue-600 font-medium py-2">
                Find Mentors
              </Link>
              <Link href="/learn/skills" className="block text-gray-700 hover:text-blue-600 font-medium py-2">
                Skill Development
              </Link>
              <Link href="/#success" className="block text-gray-700 hover:text-blue-600 font-medium py-2">
                Success Stories
              </Link>
              <Link href="#about" className="block text-gray-700 hover:text-blue-600 font-medium py-2">
                About
              </Link>
              <div className="pt-4 border-t space-y-3">
                <button onClick={signOutClick} className="block w-full text-left text-gray-700 hover:text-blue-600 font-medium py-2">
                  Sign Out
                </button>
              
              </div>
            </div>
          </div>
        )}
      </nav>
    </div>
  );
}
