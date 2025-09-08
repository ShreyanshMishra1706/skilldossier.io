import React from "react";
import SuccessStoryCard from "../components/SuccessStoryCard";

export default function Story() {
  const stories = [
    {
      name: "Aman Verma",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      story:
        "With the guidance of mentors and structured skill pathways, I cracked my first internship in web development.",
      achievement: "Frontend Developer Intern",
      company: "Zomato",
    },
    {
      name: "Priya Sharma",
      image: "https://randomuser.me/api/portraits/women/45.jpg",
      story:
        "SkillDossier mentors helped me strengthen my DSA and interview prep. I landed my dream job!",
      achievement: "Software Engineer",
      company: "Microsoft",
    },
    {
      name: "Rohit Gupta",
      image: "https://randomuser.me/api/portraits/men/65.jpg",
      story:
        "I learned data science through the skill pathways and mock interviews. Now I work on ML projects.",
      achievement: "Data Scientist",
      company: "Flipkart",
    },
     {
      name: "Arun Kumar",
      image: "https://randomuser.me/api/portraits/men/68.jpg",
      story:
        "I learned data science through the skill pathways and mock interviews. Now I work on ML projects.",
      achievement: "Data Scientist",
      company: "Flipkart",
    },
     {
      name: "Riya Sharma",
      image: "https://randomuser.me/api/portraits/women/22.jpg",
      story:
        "SkillDossier mentors helped me strengthen my DSA and interview prep. I landed my dream job!",
      achievement: "Software Engineer",
      company: "Microsoft",
    },
     {
      name: "Rakesh Sharma",
      image: "https://randomuser.me/api/portraits/men/62.jpg",
      story:
        "I learned data science through the skill pathways and mock interviews. Now I work on ML projects.",
      achievement: "Data Scientist",
      company: "Google",
    },

  ];

  return (
    <div id="success" className=" my-12 flex flex-col items-center py-10">
      <h2 className="text-2xl font-bold mb-6">Student Success Stories</h2>
      <div className="grid md:grid-cols-3 gap-6 mt-10">
        {stories.map((s, i) => (
          <SuccessStoryCard key={i} {...s} />
        ))}
      </div>
    </div>
  );
}
