import React from "react";
import { skills, experiences } from "../constants";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import CTA from "../components/CTA";

const About = () => {
  return (
    // Padding added to left and right for larger screens, smaller padding for smaller screens
    <section className="max-comtainer pt-16 sm:pt-8 sm:pl-4 sm:pr-4">
      <h1 className="head-text lg:pl-80 lg:pr-80">
        Hello i'm{" "}
        <span className="blue-gradient_text font-semibold drop-shadow-sm">
          Eduard
        </span>
      </h1>

      <div className="mt-5 flex-col gap-3 text-slate-500 lg:pl-80 lg:pr-80">
        <p>
          Software Engineer based in Italy, specializing in ERP web application
          development and solution building
        </p>
      </div>

      <div className="py-10 flex flex-col lg:pl-80 lg:pr-80">
        <h3 className="subhead-text">My Skills</h3>
        <div className="m-16 flex flex-wrap gap-12">
          {skills.map((skill) => (
            // Key prop added to avoid React warning
            <div key={skill.name} className="block-container w-20 h-20">
              <div className="btn-back rounded-xl" />
              <div className="btn-front rounded-xl flex justify-center items-center">
                <img
                  src={skill.imageUrl}
                  alt={skill.name}
                  className="w-1/2 h-1/2 object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="py-16 lg:pl-80 lg:pr-80">
        <h3 className="subhead-text">Work experience</h3>
        <div className="mt-5 flex-col gap-3 text-slate-500">
          <p>
            I've worked with all sorts of projects, leveling up my skills and
            teaming up with smart people. Here's a rundown:
          </p>
        </div>
        <div className="m-12 flex">
          <VerticalTimeline>
            {experiences.map((experience) => (
              // Key prop added to avoid React warning
              <VerticalTimelineElement
                key={experience.company_name}
                date={experience.date}
                icon={
                  <div className="flex justify-center items-center w-full h-full">
                    <img
                      src={experience.icon}
                      alt={experience.company_name}
                      className="w-[60%] h-[60%] object-contain"
                    />
                  </div>
                }
                iconStyle={{ background: experience.iconBg }}
                contentStyle={{
                  borderBottom: "8px",
                  borderStyle: "solid",
                  borderBottomColor: experience.iconBg,
                  boxShadow: "none",
                }}
              >
                <div>
                  <h3 className="text-black text-xl font-poppins font-semibold">
                    {experience.title}
                  </h3>
                  <p
                    className="text-black-500 font-medium font-base"
                    style={{ margin: 0 }}
                  >
                    {experience.company_name}
                  </p>
                </div>
                <ul className="my-5 list-disc ml-5 space-y-2">
                  {experience.points.map((point, index) => (
                    // Used index as key when no unique value exists in points
                    <li
                      key={`experience-point-${index}`}
                      className="text-black-500/50 font-normal p-1 text-sm"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </VerticalTimelineElement>
            ))}
          </VerticalTimeline>
        </div>
      </div>

      <div className="below-700:px-0 lg:pl-80 lg:pr-80">
        <hr className="border-slate-200" />
        <CTA />
      </div>
    </section>
  );
};

export default About;
