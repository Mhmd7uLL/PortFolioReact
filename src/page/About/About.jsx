import { useState } from "react";

function About() {
  const [active, setActive] = useState("education");

  return (
    <div>
      <div className="mt-16 px-4 sm:px-6 lg:mt-30 lg:px-10 xl:px-20">
        <div className="flex flex-col items-start">
          <h3 className="text-sm text-white">Summary of</h3>
          <h1 className="text-3xl sm:text-4xl font-bold text-white">Myself</h1>
          <hr></hr>
          <div className="mt-2 h-1 w-20 bg-red-500"></div>
        </div>
        <div className="mb-30 mt-10">
          <p className="text-justify text-xs text-gray-100 md:text-sm lg:text-base">
            Hello! I'm Julian, an undergraduate student of Surabaya State
            University, majoring in Informatics Engineering or known as Computer Science.
            Interested in Web Development and passionate about creating engaging, scalable
            and user-friendly web applications.<br></br>
            <br></br>
            Throughout my academic journey, I've gained a solid foundation in
            programming languages such as C++ and JavaScript. I enjoy collaborating
            on projects that challenge my problem-solving skills and allow me to contribute
            to innovative solutions.<br></br>
            <br></br>
            My goal is to continuously improve my skills on my specialization, which is Web
            Development, and contribute to impactful projects in the tech
            industry. I'm excited about the opportunities ahead and eager to
            make a positive impact through technology.
          </p>
        </div>
      </div>
      <div className="px-4 sm:px-6 lg:px-10 xl:px-20">
        <div className="flex flex-col items-start">
          <h3 className="text-sm text-white">My</h3>
          <h1 className="text-3xl sm:text-4xl font-bold text-white">Journey</h1>
          <hr></hr>
          <div className="mt-2 h-1 w-20 bg-red-500"></div>
        </div>

        <div className="flex justify-center pt-10">
          <div className="relative grid w-full max-w-[25rem] grid-cols-3 rounded-full border-2 border-red-500 p-1">
            <div
              className={`absolute bottom-1 top-1 w-1/3 rounded-full bg-red-500 transition-transform duration-300 ${
                active === "education"
                  ? "translate-x-0"
                  : active === "experience"
                    ? "translate-x-full"
                    : "translate-x-[200%]"
              }`}
            />

            <button
              onClick={() => setActive("education")}
              className={`relative z-10 h-10 rounded-full text-sm sm:text-base ${
                active === "education"
                  ? "text-white"
                  : "text-red-500 hover:bg-red-200"
              }`}
            >
              Education
            </button>

            <button
              onClick={() => setActive("experience")}
              className={`relative z-10 h-10 rounded-full text-sm sm:text-base ${
                active === "experience"
                  ? "text-white"
                  : "text-red-500 hover:bg-red-200"
              }`}
            >
              Experience
            </button>

            <button
              onClick={() => setActive("achievements")}
              className={`relative z-10 h-10 rounded-full px-4 text-sm sm:text-base ${
                active === "achievements"
                  ? "text-white"
                  : "text-red-500 hover:bg-red-200"
              }`}
            >
              Achievements
            </button>
          </div>
        </div>

        <div className="mt-10 rounded-lg bg-gray-800 px-4 pb-16 pt-2 sm:px-6 lg:px-8">
          {active === "education" && (
            <div className="animate-fade-slide mt-15 flex flex-row items-start space-y-6 sm:space-x-10 sm:space-y-0">
              <div className="mr-5 flex flex-col">
                <div className="mt-2 mb-1 h-5 w-5 animate-pulse rounded-full bg-red-500"></div>
                <div className="ml-2 h-48 sm:h-35 border-l-3 border-white"></div>
                <div className="mt-1 h-5 w-5 rounded-full border-2 border-red-700 bg-gray-900"></div>
              </div>
              <div>
                <div className="text-white">
                  <h4 className="text-2xl font-semibold">
                    Surabaya State University
                  </h4>
                  <p>
                    Bachelor of Computer Science
                    <span className="font-bold text-red-500">
                      {" "}
                      (2024 - Present)
                    </span>
                  </p>
                  <p className="mt-2 text-gray-400">
                    focuses on the development and maintenance of software
                    applications that include various logic algorithms, data
                    structures and security.
                  </p>
                </div>
                <div className="mt-15 text-white">
                  <h4 className="mt-9 text-2xl font-semibold">
                    SMAN 1 Lamongan
                  </h4>
                  <p>
                    Science
                    <span className="font-bold text-red-500">
                      {" "}
                      (2021 - 2024)
                    </span>
                  </p>
                </div>
              </div>
            </div>
          )}

          {active === "experience" && (
            <div className="animate-fade-slide mt-15 flex flex-row items-start space-y-6 sm:space-x-10 sm:space-y-0">
              <div className="mr-5 flex flex-col">
                <div className="mb-1 h-5 w-5 animate-pulse rounded-full bg-red-500"></div>
                <div className="ml-2 h-20 border-l-3 border-white"></div>
              </div>
              <div>
                <div className="text-white">
                  <h4 className="text-2xl font-semibold">Volunteer</h4>
                  <p className="mb-2">
                    Logistics Specialist - Mbak Mas Fakultas Teknik
                    <span className="font-bold text-red-500"> (Nov 2025)</span>
                  </p>
                  <p className="my-2 text-gray-400">
                    Responsible for all equipment used for the event. Starting
                    from picking up the equipment, through the event's
                    implementation, until the event is finished.
                  </p>
                  <a
                    href="https://drive.google.com/file/d/10dB3JMp55SJ_L6R3-WLpPslvAurcunv2/view?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative z-10 cursor-pointer rounded-sm bg-red-500 px-2 py-1 text-xl text-red-100 hover:bg-red-900"
                  >
                    Certificate ↗
                  </a>
                </div>
              </div>
            </div>
          )}

          {active === "achievements" && (
            <div className="animate-fade-slide mt-15 flex flex-row items-start space-y-6 sm:space-x-10 sm:space-y-0">
              <div className="mr-5 flex flex-col">
                <div className="mb-1 h-5 w-5 animate-pulse rounded-full bg-red-500"></div>
                <div className="ml-2 h-46 border-l-3 border-white"></div>
                <div className="mt-1 h-5 w-5 rounded-full border-2 border-red-700 bg-gray-900"></div>
              </div>
              <div>
                <div className="text-white">
                  <h4 className="text-2xl font-semibold">
                    INSYFEST - UI UX DESIGN
                  </h4>
                  <p className="text-red-500">Team Competition</p>
                  <p className="mb-2">
                    3rd Place
                    <span className="font-bold text-red-500"> (Nov 2025)</span>
                  </p>
                  <a
                    href="https://drive.google.com/file/d/1j3BpABp2EKx2KNrIE8SoS0EOW49FqHC2/view?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative z-10 cursor-pointer rounded-sm bg-red-500 px-2 py-1 text-xl text-red-100 hover:bg-red-900"
                  >
                    Certificate ↗
                  </a>
                </div>
                <div className="mt-23 text-white">
                  <h4 className="text-2xl font-semibold">
                    SLP UNESA - Web Development
                  </h4>
                  <p className="text-red-500">Individual Competition</p>
                  <p className="mb-2">
                    3rd Place
                    <span className="font-bold text-red-500"> (July 2025)</span>
                  </p>
                  <a
                    href="https://drive.google.com/file/d/100VMD2_yDQBjizEcsbzLmrxBACONuWyu/view?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative z-10 cursor-pointer rounded-sm bg-red-500 px-2 py-1 text-xl text-red-100 hover:bg-red-900"
                  >
                    Certificate ↗
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default About;
