"use client";

import { ChevronRight } from "lucide-react";
import { ChevronLeft } from "lucide-react";
import { Quote } from "lucide-react";
import { useState } from "react";

export default function App() {
  return <Reviews />;
}

const Reviews = () => {
  const [person, setPerson] = useState(reviewsData);
  const [personIndex, setPersonIndex] = useState(0);

  const swipeButton = () => {
    if (personIndex === person.length - 1) {
      setPersonIndex(0);
    } else {
      setPersonIndex((prev) => prev + 1);
    }
  };
  console.log("rdom:", swipeButton);
  const randomReview = () => {
    let randomPerson = Math.floor(Math.random() * reviewsData.length);
    if (randomPerson === reviewsData.length) {
      randomPerson = reviewsData.length + 1;
    }
    setPersonIndex(randomPerson);
  };
  console.log("random:", randomReview);

  return (
    <div className="flex items-center justify-center h-screen">
      <div className=" w-150 h-109 flex justify-center flex-col items-center shadow-xl/30 py-6 px-8  ">
        <Review reviewsData={reviewsData[personIndex]} />;
        <div className="flex gap-2 mb-2">
          <button onClick={swipeButton} className="text-indigo-800">
            <ChevronLeft />
          </button>

          <button onClick={swipeButton} className="text-indigo-800">
            <ChevronRight />
          </button>
        </div>
        <button
          onClick={randomReview}
          className="py-1 px-3 text-[13.3px] font-medium text-[#645cff] bg-[#c1beff] rounded-md hover:bg-[#3c3799] hover:text-[#645cff]"
        >
          Surprise Me
        </button>
      </div>
    </div>
  );
};

const Review = ({ reviewsData }) => {
  const { id, name, imageURl, description, role } = reviewsData;
  return (
    <div
      key={id}
      className="w-150 h-93 flex justify-center flex-col items-center px-8  "
    >
      <div className="relative">
        <img
          className=" w-37.5 h-37.5 rounded-full object-cover border-t-8 border-r-8 border-indigo-500"
          src={imageURl}
          alt={name}
        />
        <div className="bg-indigo-500 rounded-full w-10 h-10 absolute top-1 left-0 flex items-center justify-center text-white ">
          <Quote size={16} strokeWidth={3} />
        </div>
      </div>

      <h1 className="text-black text-[25px] font-medium">{name}</h1>
      <p className="text-indigo-500 text-[13.6px] font-semibold pb-2">{role}</p>
      <p className="text-gray-600 text-[16px] mb-3 font-medium text-center px-1">
        {description}
      </p>
    </div>
  );
};

const reviewsData = [
  {
    id: 1,
    imageURl: "https://course-api.com/images/people/person-1.jpeg",
    name: "Susan Smith",
    role: "WEB DEVELOPER",
    description:
      "I'm baby meggings twee health goth +1. Bicycle rights tumeric chartreuse before they sold out chambray pop-up. Shaman humblebrag pickled coloring book salvia hoodie, cold-pressed four dollar toast everyday carry",
  },
  {
    id: 2,
    imageURl: "https://course-api.com/images/people/person-2.jpeg",
    name: "Anna Johnson",
    role: "WEB DESIGNER",
    description:
      "Helvetica artisan kinfolk thundercats lumbersexual blue bottle. Disrupt glossier gastropub deep v vice franzen hell of brooklyn twee enamel pin fashion axe.photo booth jean shorts artisan narwhal.",
  },
  {
    id: 3,
    imageURl: "https://course-api.com/images/people/person-3.jpeg",
    name: "Peter Jones",
    role: "INTERN",
    description:
      "Sriracha literally flexitarian irony, vape marfa unicorn. Glossier tattooed 8-bit, fixie waistcoat offal activated charcoal slow-carb marfa hell of pabst raclette post-ironic jianbing swag.",
  },
  {
    id: 4,
    imageURl: "https://course-api.com/images/people/person-4.jpeg",
    name: "Bill Anderson",
    role: "THE BOSS",
    description:
      "Edison bulb put a bird on it humblebrag, marfa pok pok heirloom fashion axe cray stumptown venmo actually seitan. VHS farm-to-table schlitz, edison bulb pop-up 3 wolf moon tote bag street art shabby chic.",
  },
];
