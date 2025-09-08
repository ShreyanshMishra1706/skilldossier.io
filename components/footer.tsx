import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-100 border-t border-gray-300 py-6 ">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-gray-600 text-sm">
        {/* Copyright */}
        <p>
          © {new Date().getFullYear()} <span className="font-semibold">SkillDossier</span>. All rights reserved.
        </p>

        {/* Made By */}
        <p className="mt-3 md:mt-0">
          Made with ❤️ by <span className="font-medium">Shreyansh Mishra</span>
        </p>
      </div>
    </footer>
  );
}
