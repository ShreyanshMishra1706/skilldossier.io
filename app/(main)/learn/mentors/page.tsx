import React from "react";
import MentorCard from "../../_components/mentorCards";
export default function MentorsPage() {
  return (
    <div className="pt-8 ">
        <div className="flex justify-center flex-col flex-wrap text-center mb-16">
            <h2 className="text-2xl sm:text-4xl font-bold text-gray-900 mb-4">
              Learn from Industry Experts
            </h2>
            <p className="text-md sm:text-lg text-gray-600 max-w-2xl mx-auto">
              Connect with top professionals and accelerate your career growth through expert-led mentorship programs
            </p>
          </div>
    <div className=" flex flex-wrap max-md:flex-col md:px-20 justify-center items-center pb-8 gap-10">
     <div className="">
         <MentorCard
        name="Neil Patel"
        role="Digital Marketer"
        image="https://yt3.googleusercontent.com/ytc/AGIKgqMx-YourImageLink"
        rating={4.5}
        hours={29.4}
        description="Master digital marketing strategies, SEO, content marketing, and social media growth with Neil Patel."
        youtube="https://www.youtube.com/user/neilvkpatel"
        skills={["SEO", "Content Marketing", "Social Media", "Branding"]}
      />
      </div>
           <div>
         <MentorCard
             name="Shradha Khapra"
             role="Software Engineer | Educator"
             image="https://yt3.googleusercontent.com/ytc/AGIKgqNWv7ApnaCollege"
             rating={4.8}
             hours={42.0}
             description="Co-founder of Apna College. Sharing coding, DSA, and career guidance for students and beginners."
             youtube="https://www.youtube.com/c/ApnaCollegeOfficial"
             skills={["DSA", "Java", "Web Development", "Career Guidance"]}
      />
      </div>
           <div>
         <MentorCard
            name="Hitesh Choudhary"
            role="Full-Stack Developer | Educator"
            image="https://yt3.googleusercontent.com/ytc/AGIKgqMHiteshChoudhary"
            rating={4.7}
            hours={55.2}
            description="Creator o          f Chai aur Code. Covers programming, DevOps, full-stack development, and real-world projects."
            youtube="https://www.youtube.com/c/HiteshChoudharydotcom"
            skills={["Full-Stack", "React", "Node.js", "DevOps"]}
        />
      </div>
           <div>
         <MentorCard
        name="Neil Patel"
        role="Digital Marketer"
        image="https://yt3.googleusercontent.com/ytc/AGIKgqMx-YourImageLink"
        rating={4.5}
        hours={29.4}
        description="Master digital marketing strategies, SEO, content marketing, and social media growth with Neil Patel."
        youtube="https://www.youtube.com/user/neilvkpatel"
        skills={["SEO", "Content Marketing", "Social Media", "Branding"]}
      />
      </div>
           <div>
         <MentorCard
             name="Love Babbar"
             role="Software Engineer | Mentor"
             image="https://yt3.googleusercontent.com/ytc/AGIKgqMLoveBabbar"
            rating={4.6}
             hours={38.7}
            description="Founder of CodeHelp. Focused on DSA, system design, and interview preparation for placements."
             youtube="https://www.youtube.com/c/CodeHelpbyBabbar"
             skills={["DSA", "C++", "System Design", "Placements"]}
      />
      </div>
                 <div>
         <MentorCard
            name="Anuj Bhaiya"
            role="Educator | Software Engineer"
            image="https://yt3.googleusercontent.com/ytc/AGIKgqMAnujBhaiya"
            rating={4.5}
            hours={34.1}
            description="Teaches computer science, coding, and career-related skills in a fun and easy way."
            youtube="https://www.youtube.com/c/AnujBhaiya"
            skills={["Python", "DSA", "Machine Learning", "Career Tips"]}          
      />
      </div>
                 <div>
         <MentorCard
               name="CodeWithHarry"
               role="Educator | Programmer"
               image="https://yt3.googleusercontent.com/ytc/AGIKgqMCodeWithHarry"
               rating={4.9}
               hours={60.5}
               description="Popular Indian coding YouTuber. Covers Python, JavaScript, web dev, and full courses in Hindi."
               youtube="https://www.youtube.com/c/CodeWithHarry"
               skills={["Python", "JavaScript", "Web Development", "C++"]}
      />
      </div>
                 <div>
         <MentorCard
           name="Tanay Pratap"
           role="Ex-Microsoft | Founder of Invact"
           image="https://yt3.googleusercontent.com/ytc/AGIKgqMTanayPratap"
           rating={4.8}
           hours={47.3}
           description="Tech educator and mentor. Focused on React, startups, and mentorship for developers."
           youtube="https://www.youtube.com/c/TanayPratap"
           skills={["React", "Career Guidance", "Startups", "Mentorship"]}         
      />
      </div>
    </div>
    </div>
  );
}
