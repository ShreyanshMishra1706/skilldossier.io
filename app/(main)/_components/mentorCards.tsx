// // MentorCard.jsx
// import React from "react";
// import { FaYoutube, FaStar } from "react-icons/fa";

// export default function MentorCard({ 
//   name, 
//   role, 
//   image, 
//   rating, 
//   hours, 
//   description, 
//   youtube 
// }) {
//   return (
//     <div className="bg-white shadow rounded-lg overflow-hidden max-w-sm">
//       {/* Top Banner */}
//       <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-28 flex justify-center items-center">
//         <img
//           src={image}
//           alt={name}
//           className="w-20 h-20 rounded-full border-4 border-white shadow-lg object-cover"
//         />
//       </div>

//       {/* Content */}
//       <div className="p-5">
//         <h3 className="text-lg font-semibold">{role}</h3>
//         <p className="text-gray-600">{name}</p>

//         {/* Ratings + Hours */}
//         <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
//           <span className="flex items-center gap-1">
//             <FaStar className="text-yellow-400" /> {rating}
//           </span>
//           <span>{hours} total hours</span>
//         </div>

//         {/* Description */}
//         <p className="mt-3 text-gray-700 text-sm">{description}</p>

//         {/* Buttons */}
//         <div className="mt-4 flex gap-3">
//           <a
//             href={youtube}
//             target="_blank"
//             rel="noreferrer"
//             className="flex items-center gap-2 bg-red-600 text-white px-3 py-2 rounded-lg hover:bg-red-700"
//           >
//             <FaYoutube /> YouTube
//           </a>
//           <button className="bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700">
//             Connect
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }


import React from "react";
import { FaYoutube, FaStar } from "react-icons/fa";

type MentorCardProps = {
  name: string;
  role: string;
  image: string;
  rating: number;
  hours: number;
  description: string;
  youtube: string;
  skills?: string[]; // optional
};

const MentorCard: React.FC<MentorCardProps> = ({
  name,
  role,
  image,
  rating,
  hours,
  description,
  youtube,
  skills = [],
}) => {
  return (
    <div className="bg-white shadow rounded-lg overflow-hidden max-w-sm">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-28 flex justify-center items-center">
        <img
          src={image}
          alt={name}
          className="w-20 h-20 rounded-full border-4 border-white shadow-lg object-cover"
        />
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-lg font-semibold">{role}</h3>
        <p className="text-gray-600">{name}</p>

        {/* Ratings + Hours */}
        <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
          <span className="flex items-center gap-1">
            <FaStar className="text-yellow-400" /> {rating}
          </span>
          <span>{hours} total hours</span>
        </div>

        {/* Description */}
        <p className="mt-3 text-gray-700 text-sm">{description}</p>

        {/* Skills (optional) */}
        {skills.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {skills.map((skill, i) => (
              <span
                key={i}
                className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
              >
                {skill}
              </span>
            ))}
          </div>
        )}

        {/* Buttons */}
        <div className="mt-4 flex gap-3">
          <a
            href={youtube}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 bg-red-600 text-white px-3 py-2 rounded-lg hover:bg-red-700"
          >
            <FaYoutube /> YouTube
          </a>
          <button className="bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700">
            Connect
          </button>
        </div>
      </div>
    </div>
  );
};

export default MentorCard;
