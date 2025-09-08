import React from "react";

type SkillCardProps = {
  title: string;
  description: string;
  level: string; // Beginner, Intermediate, Advanced
  icon?: string; // optional emoji/icon
};

const SkillCard: React.FC<SkillCardProps> = ({
  title,
  description,
  level,
  icon = "📘",
}) => {
  return (
    <div className="bg-white shadow-md rounded-lg p-6 max-w-sm hover:shadow-lg transition">
      <div className="flex items-center gap-3">
        <span className="text-3xl">{icon}</span>
        <h3 className="font-semibold text-lg">{title}</h3>
      </div>
      <p className="mt-3 text-sm text-gray-600">{description}</p>
      <div className="mt-3 text-xs font-medium text-blue-600">
        Difficulty: {level}
      </div>
      <button className="mt-4 w-full bg-orange-500 text-white py-2 rounded-md hover:bg-orange-600">
        View Pathway
      </button>
    </div>
  );
};

export default SkillCard;
