import React from "react";
import SkillCard from "../../_components/skillCard";;

export default function SkillsGrid() {
  const skills = [
    {
      title: "Web Development",
      description: "Learn HTML, CSS, JavaScript, React and build modern apps.",
      level: "Beginner → Advanced",
      icon: "🌐",
    },
    {
      title: "Data Science",
      description: "Master Python, Machine Learning, and AI for real-world problems.",
      level: "Intermediate → Advanced",
      icon: "📊",
    },
    {
      title: "UI/UX Design",
      description: "Design intuitive user interfaces with Figma and prototyping tools.",
      level: "Beginner → Intermediate",
      icon: "🎨",
    },
    {
      title: "Cloud & DevOps",
      description: "Work with AWS, Docker, and CI/CD pipelines to deploy at scale.",
      level: "Advanced",
      icon: "☁️",
    },
    {
      title: "Soft Skills",
      description: "Improve communication, leadership, and teamwork abilities.",
      level: "All Levels",
      icon: "🗣️",
    },
    {
      title: "Cybersecurity",
      description: "Understand security fundamentals, networking, and ethical hacking.",
      level: "Intermediate",
      icon: "🔐",
    },
  ];

  return (
    <div className=" py-10">
      <h2 className="text-2xl font-bold text-center mb-8">Explore Skills</h2>
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6 px-6">
        {skills.map((s, i) => (
          <SkillCard key={i} {...s} />
        ))}
      </div>
    </div>
  );
}
