/* eslint-disable @next/next/no-img-element */
import React from "react";

import { workExperience } from "@/data";
import { Button } from "./ui/MovingBorders";

const Experience = () => {
  return (
    <section id="experience" className="w-full py-10 md:py-20">
      <h1 className="heading">
        My <span className="text-purple">work experience</span>
      </h1>

      <div className="mt-8 grid grid-cols-1 gap-6 md:mt-12 md:grid-cols-2">
        {workExperience.map((card) => (
          <Button
            as="div"
            key={card.id}
            duration={12000 + card.id * 2000}
            borderRadius="1.75rem"
            className="bg-[rgb(4,7,29)] text-white"
          >
            <div className="flex flex-col gap-2 p-3 py-6 md:p-5 lg:flex-row lg:items-center lg:p-10">
              <img
                src={card.thumbnail}
                alt={card.title}
                className="w-16 md:w-20 lg:w-24"
              />
              <div className="lg:ms-5">
                <h1 className="text-start text-xl font-bold md:text-2xl">
                  {card.title}
                </h1>
                <p className="mt-3 text-start font-semibold text-white-100">
                  {card.desc}
                </p>
              </div>
            </div>
          </Button>
        ))}
      </div>
    </section>
  );
};

export default Experience;
