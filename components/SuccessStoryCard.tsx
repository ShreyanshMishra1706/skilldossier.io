import React from "react";

type SuccessStoryProps = {
  name: string;
  image: string;
  story: string;
  achievement: string;
  company: string;
};

const SuccessStoryCard: React.FC<SuccessStoryProps> = ({
  name,
  image,
  story,
  achievement,
  company,
}) => {
  return (
    <div className="bg-white shadow-md rounded-lg p-6 max-w-sm">
      <div className="flex items-center gap-4">
        <img
          src={image}
          alt={name}
          className="w-16 h-16 rounded-full object-cover border-2 border-blue-600"
        />
        <div>
          <h3 className="font-semibold text-lg">{name}</h3>
          <p className="text-sm text-gray-500">{achievement}</p>
        </div>
      </div>
      <p className="mt-4 text-gray-700 text-sm">{story}</p>
      <div className="mt-3 text-sm font-medium text-blue-600">
        🎉 Placed at {company}
      </div>
    </div>
  );
};

export default SuccessStoryCard;
