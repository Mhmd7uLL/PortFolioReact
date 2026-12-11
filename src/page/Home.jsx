import { Link } from "react-router-dom";
import { useState } from "react";

import postgre from "../assets/project-src/postgre.png";
import docker from "../assets/project-src/docker.svg";
import node from "../assets/project-src/nodejs.svg";
import rt from "../assets/project-src/react.svg";
import js from "../assets/project-src/js.svg";
import bs from "../assets/project-src/bs.svg";
import ex from "../assets/project-src/express.png";
import mysql from "../assets/project-src/mysql.svg";

// Importing project pics
import siakadu from "../assets/siakadu.jpeg";
import cegahScam from "../assets/cegahScam.png";
import sidoharjo from "../assets/sidoharjo.png";

function Home() {
  const [showAbout, setShowAbout] = useState("summary");
  const [selectedOption, setSelectedOption] = useState("summary");
  const [isOpen, setIsOpen] = useState(false);

  return (
    <main className="px-6 flex flex-col gap-35 lg:px-30">
      <header className="pt-35">
        <div className="max-w-2xl text-center lg:text-left">
          <h1 className="z-10 mb-4 text-4xl font-light leading-tight sm:text-6xl lg:text-7xl">
            Hello!, I'm<br></br>
            <span className="font-medium">Julian</span>
          </h1>
          <p className="mx-auto text-sm max-w-xl text-justify text-gray-300 sm:text-md lg:mx-0">
            Full time student from Surabaya State University, majoring in
            Informatics Engineering. Passionate in Software Development.
          </p>
          <a
            className="mt-4 text-sm inline-block text-gray-400 hover:underline lg:text-base"
            href="https://drive.google.com/file/d/1VdQzS2BFoaLA9E4s7Bgj1ui6tYODpa67/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
          >
            <h3>My Resume/CV ↗</h3>
          </a>
          <div className="relative z-10 mt-5 grid grid-cols-2 gap-3 text-center">
            <Link
              to="/about"
              className="text-sm rounded-md border-2 border-[#169976] py-2 text-white transition duration-300 hover:cursor-pointer hover:bg-[#169976] lg:text-base"
            >
              Get to know
            </Link>
            <Link
              to="/contact"
              className="text-sm rounded-md border-2 border-[#169976] py-2 text-white transition duration-300 hover:cursor-pointer hover:bg-[#169976] lg:text-base"
            >
              Contact
            </Link>
          </div>
        </div>
      </header>

      <div>
        <div className="flex flex-col items-start">
          <h3 className="text-sm sm:text-lg text-white">About</h3>
          <h1 className="text-3xl sm:text-4xl font-bold text-white">Myself</h1>
          <hr></hr>
          <div className="relative z-10 mb-3 mt-2 flex w-full flex-row items-center justify-between text-white">
            <div className="mt-2 h-1 w-20 bg-[#169976]"></div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-5">
          <div className="flex flex-col w-1/4 max-[768px]:hidden">
            <button
              onClick={() => setShowAbout("summary")}
              className={`block w-full border-t border-[#169976] px-5 py-5 text-start indent-0 transition-[text-indent,background-color] duration-300 ease-in-out ${
                showAbout === "summary"
                  ? "bg-[#169976] indent-[calc(50%-3rem)]"
                  : "hover:bg-[#169975] hover:indent-[calc(50%-3rem)]"
              }`}
            >
              Summary
            </button>
            <button
              onClick={() => setShowAbout("education")}
              className={`block w-full border-t border-[#169976] px-5 py-5 text-start indent-0 transition-[text-indent,background-color] duration-300 ease-in-out ${
                showAbout === "education"
                  ? "bg-[#169976] indent-[calc(50%-3rem)]"
                  : "hover:bg-[#169975] hover:indent-[calc(50%-3rem)]"
              }`}
            >
              Education
            </button>
            <button
              onClick={() => setShowAbout("experience")}
              className={`block w-full border-t border-[#169976] px-5 py-5 text-start indent-0 transition-[text-indent,background-color] duration-300 ease-in-out ${
                showAbout === "experience"
                  ? "bg-[#169976] indent-[calc(50%-3rem)]"
                  : "hover:bg-[#169975] hover:indent-[calc(50%-3rem)]"
              }`}
            >
              Experience
            </button>
            <button
              onClick={() => setShowAbout("achievement")}
              className={`block w-full border-y border-[#169976] px-5 py-5 text-start transition-[text-indent,background-color] duration-300 ease-in-out ${
                showAbout === "achievement"
                  ? "bg-[#169976] indent-[calc(50%-3.5rem)]"
                  : "hover:bg-[#169975] hover:indent-[calc(50%-3.5rem)]"
              }`}
            >
              Achievements
            </button>

            <button
              onClick={() => setShowAbout("certification")}
              className={`block w-full border-b border-[#169976] px-5 py-5 text-start transition-[text-indent,background-color] duration-300 ease-in-out ${
                showAbout === "certification"
                  ? "bg-[#169976] indent-[calc(50%-3.5rem)]"
                  : "hover:bg-[#169975] hover:indent-[calc(50%-3.5rem)]"
              }`}
            >
              Certification
            </button>
          </div>

          {/* MOBILE */}
          <div className="relative w-full lg:hidden">
            {/* Dropdown Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`flex flex-row justify-between w-full rounded-md border-x border-t text-xs border-[#169975] px-4 py-3 text-left ${
                showAbout === selectedOption
                  ? "bg-[#169976]"
                  : "hover:bg-[#169975]"
              }`}
            >
              <p>{selectedOption}</p>
              <p>v</p>
            </button>

            {/* Dropdown Options */}
            {isOpen && (
              <div className="absolute z-10 mt-1 w-full rounded-md border border-[#169975] bg-[#222]">
                {[
                  "summary",
                  "education",
                  "experience",
                  "achievement",
                  "certification",
                ].map((option) => (
                  <button
                    key={option}
                    onClick={() => {
                      setSelectedOption(option);
                      setIsOpen(false);
                      setShowAbout(option);
                    }}
                    className="block w-full px-4 py-3 text-left text-xs hover:bg-[#169975]"
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}
          </div>

          {showAbout === "summary" && (
            <div className="w-full">
              <p className="text-justify text-xs text-gray-100 md:text-sm lg:text-base">
                Hello! I'm Julian, an undergraduate student of Surabaya State
                University, majoring in Informatics Engineering or known as
                Computer Science. Interested in Web Development and passionate
                about creating engaging, scalable and user-friendly web
                applications.<br></br>
                <br></br>
                Throughout my academic journey, I've gained a solid foundation
                in programming languages such as C++ and JavaScript. I enjoy
                collaborating on projects that challenge my problem-solving
                skills and allow me to contribute to innovative solutions.
                <br></br>
                <br></br>
                My goal is to continuously improve my skills on my
                specialization, which is Web Development, and contribute to
                impactful projects in the tech industry. I'm excited about the
                opportunities ahead and eager to make a positive impact through
                technology.
              </p>
            </div>
          )}

          {/* DESKTOP LAYOUT */}
          {showAbout === "education" && (
            <div className="w-full flex flex-col gap-5 max-[768px]:hidden">
              <div className="w-full flex flex-row justify-between max-[768px]:flex-col max-[768px]:gap-8 px-5 py-5 border border-[#169976]">
                <div>
                  <p>
                    June 2024 - <span className="italic">Present</span>
                  </p>
                  <p className="italic text-xs">2 years, 6 months</p>
                </div>
                <div className="max-[768px]:text-end text-center font-semibold flex items-center">
                  Universitas Negeri Surabaya
                </div>
                <div className="lg:text-end">
                  <p>Teknik Informatika</p>
                  <p className="italic text-xs">Recent GPA: 3.85</p>
                </div>
              </div>
              <div className="w-full flex flex-row justify-between max-[768px]:flex-col px-5 py-5 border border-[#169976]">
                <div>
                  <p>July 2021 - June 2024</p>
                  <p className="italic text-xs">2 years, 11 months</p>
                </div>
                <div className="lg:text-center font-semibold">
                  SMAN 1 Lamongan
                </div>
                <div className="lg:text-end">
                  <p>IPA/SCIENCE</p>
                  <p className="italic text-xs">GPA: 90.3</p>
                </div>
              </div>
            </div>
          )}
          {showAbout === "experience" && (
            <div className="w-full flex flex-col gap-5 max-[768px]:hidden">
              <div className="w-full grid grid-cols-3 py-5 px-5 border border-[#169976]">
                <div>
                  <p>Independent Study</p>
                  <a href="" className="italic text-xs hover:text-gray-400">
                    Credential Here ↗
                  </a>
                </div>
                <div className="text-center font-semibold">
                  <p className="font-semibold">Infinite Learning</p>
                  <p className="italic text-xs">
                    UI/UX & Web Development Cohort 2026
                  </p>
                </div>
                <div className="text-end">Agu 2026 - Dec 2026</div>
              </div>
              <div className="w-full grid grid-cols-3 py-5 px-5 border border-[#169976]">
                <div>
                  <p>Volunteer</p>
                  <a
                    href="https://drive.google.com/file/d/10dB3JMp55SJ_L6R3-WLpPslvAurcunv2/view?usp=sharing"
                    className="italic text-xs hover:text-gray-400"
                  >
                    Credential Here ↗
                  </a>
                </div>
                <div className="text-center font-semibold">
                  <p className="font-semibold">Mbak Mas FT UNESA</p>
                  <p className="italic text-xs">Logistics Staff</p>
                </div>
                <div className="text-end">Nov 2026</div>
              </div>
            </div>
          )}
          {showAbout === "achievement" && (
            <div className="w-full flex flex-col gap-5 max-[768px]:hidden">
              <div className="w-full grid grid-cols-3 py-5 px-5 border border-[#169976]">
                <div>
                  <p>Competition</p>
                  <a
                    href="https://drive.google.com/file/d/1j3BpABp2EKx2KNrIE8SoS0EOW49FqHC2/view?usp=sharing"
                    className="italic text-xs hover:text-gray-400"
                  >
                    Credential Here ↗
                  </a>
                </div>
                <div className="text-center font-semibold">
                  <p className="font-semibold">3rd Place UI/UX Design</p>
                  <p className="italic text-xs">INSYFEST UBP Karawang</p>
                </div>
                <div className="text-end">Nov 2025</div>
              </div>
              <div className="w-full grid grid-cols-3 py-5 px-5 border border-[#169976]">
                <div>
                  <p>Competition</p>
                  <a
                    href="https://drive.google.com/file/d/100VMD2_yDQBjizEcsbzLmrxBACONuWyu/view?usp=sharing"
                    className="italic text-xs hover:text-gray-400"
                  >
                    Credential Here ↗
                  </a>
                </div>
                <div className="text-center font-semibold">
                  <p className="font-semibold">3rd Place Web Development</p>
                  <p className="italic text-xs">SLP UNESA</p>
                </div>
                <div className="text-end">July 2025</div>
              </div>
            </div>
          )}
          {showAbout === "certification" && (
            <div className="w-full flex flex-col max-[768px]:hidden">
              <div className="w-full grid grid-cols-3 py-5 px-5 border border-[#169976]">
                <div>
                  <p>Certificate of Completion</p>
                  <a
                    href="https://www.dicoding.com/certificates/1OP8RVLVQZQK"
                    className="italic text-xs hover:text-gray-400"
                  >
                    Credential Here ↗
                  </a>
                </div>
                <div className="text-center w-100">
                  <p className="font-semibold">
                    Belajar Back-End Pemula dengan JavaScript
                  </p>
                  <p className="italic text-xs">Dicoding Academy</p>
                </div>
                <div className="text-end">May 2026</div>
              </div>
            </div>
          )}

          {/* MOBILE LAYOUT */}
          {showAbout === "education" && (
            <div className="w-full flex flex-col gap-5 lg:hidden">
              <div className="w-full grid px-5 py-5 border border-[#169976]">
                <div className="flex flex-row justify-between text-xs">
                  <div>
                    <p className="font-semibold">Universitas Negeri Surabaya</p>
                    <p className="italic">June 2024 - Present</p>
                  </div>
                  <div className="text-end">
                    <p>Teknik Informatika</p>
                    <p className="italic">Latest GPA: 3.85</p>
                  </div>
                </div>
              </div>
              <div className="w-full grid px-5 py-5 border border-[#169976]">
                <div className="flex flex-row justify-between text-xs">
                  <div>
                    <p className="font-semibold">SMAN 1 Lamongan</p>
                    <p className="italic">July 2021 - June 2024</p>
                  </div>
                  <div className="text-end">
                    <p>IPA/Science</p>
                    <p className="italic">GPA: 90.3</p>
                  </div>
                </div>
              </div>
            </div>
          )}
          {showAbout === "experience" && (
            <div className="w-full flex flex-col gap-5 lg:hidden">
              <div className="w-full grid px-5 py-5 border border-[#169976]">
                <div className="flex flex-row justify-between text-xs">
                  <div>
                    <p className="font-semibold">Infinite Learning</p>
                    <p className="italic">UI/UX & Web Develpment Cohort</p>
                  </div>
                  <div className="text-end">
                    <p>Agu 2026 - Dec 2026</p>
                    <a href="">Credential ↗</a>
                  </div>
                </div>
              </div>
              <div className="w-full grid px-5 py-5 border border-[#169976]">
                <div className="flex flex-row justify-between text-xs">
                  <div>
                    <p className="font-semibold">Mbak Mas FT UNESA</p>
                    <p className="italic">Volunteer - Logistic Staff</p>
                  </div>
                  <div className="text-end">
                    <p>Nov 2025</p>
                    <a
                      href="https://drive.google.com/file/d/10dB3JMp55SJ_L6R3-WLpPslvAurcunv2/view?usp=sharing"
                      className="italic text-xs hover:text-gray-400"
                    >
                      Credential ↗
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}
          {showAbout === "achievement" && (
            <div className="w-full flex flex-col gap-5 lg:hidden">
              <div className="w-full grid px-5 py-5 border border-[#169976]">
                <div className="flex flex-row justify-between text-xs">
                  <div>
                    <p className="font-semibold">3rd Place UI/UX Design</p>
                    <p className="italic">INSYFEST UBP Karawang</p>
                  </div>
                  <div className="text-end">
                    <p>Nov 2025</p>
                    <a
                      href="https://drive.google.com/file/d/1j3BpABp2EKx2KNrIE8SoS0EOW49FqHC2/view?usp=sharing"
                      className="italic text-xs hover:text-gray-400"
                    >
                      Credential ↗
                    </a>
                  </div>
                </div>
              </div>
              <div className="w-full grid px-5 py-5 border border-[#169976]">
                <div className="flex flex-row justify-between text-xs">
                  <div>
                    <p className="font-semibold">3rd Place Web Development</p>
                    <p className="italic">SLP UNESA</p>
                  </div>
                  <div className="text-end">
                    <p>July 2025</p>
                    <a
                      href="https://drive.google.com/file/d/100VMD2_yDQBjizEcsbzLmrxBACONuWyu/view?usp=sharing"
                      className="italic text-xs hover:text-gray-400"
                    >
                      Credential ↗
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}
          {showAbout === "certification" && (
            <div className="w-full flex flex-col lg:hidden">
              <div className="w-full grid px-5 py-5 border border-[#169976]">
                <div className="flex flex-row justify-between text-xs">
                  <div>
                    <p className="font-semibold">Belajar Back-End Pemula dengan JavaScript</p>
                    <p className="italic">Dicoding Academy</p>
                  </div>
                  <div className="text-end">
                    <p>May 2026</p>
                    <a
                    href="https://www.dicoding.com/certificates/1OP8RVLVQZQK"
                    className="italic text-xs hover:text-gray-400"
                  >
                      Credential ↗
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div>
        <div className="flex flex-col items-start">
          <h3 className="text-sm sm:text-lg text-white">Featured</h3>
          <h1 className="text-3xl sm:text-4xl font-bold text-white">
            Projects
          </h1>
          <hr></hr>
          <div className="relative z-10 mb-3 mt-2 flex w-full flex-row items-center justify-between text-white">
            <div className="mt-2 h-1 w-20 bg-[#169976]"></div>
            <p className="text-sm hover:cursor-pointer hover:text-[#169976] lg:text-base">
              <Link to="/projects">Show All</Link>
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 text-white md:grid-cols-3">
          <div className="overflow-hidden rounded-lg bg-gray-800 transition duration-300 hover:scale-105">
            <div className="relative hover:cursor-pointer">
              <a href="https://github.com/Mhmd7uLL/CegahScam">
                <img src={cegahScam} className="h-auto w-full" />
                <div className="absolute inset-0 flex flex-col justify-end bg-black/60 p-4">
                  <h4 className="mb-2 font-bold text-white">CegahScam</h4>
                  <div className="flex flex-wrap gap-2">
                    <img
                      src={js}
                      alt="JavaScript"
                      className="h-7 w-7 sm:h-8 sm:w-8"
                    ></img>
                    <img
                      src={rt}
                      alt="React"
                      className="h-7 w-7 sm:h-8 sm:w-8"
                    ></img>
                    <img
                      src={bs}
                      alt="Bootstrap"
                      className="h-7 w-7 sm:h-8 sm:w-8"
                    ></img>
                    <img
                      src={node}
                      alt="Node"
                      className="h-7 w-7 sm:h-8 sm:w-8"
                    ></img>
                    <img
                      src={ex}
                      alt="Express"
                      className="h-7 w-7 sm:h-8 sm:w-8"
                    ></img>
                    <img
                      src={docker}
                      alt="Docker"
                      className="h-7 w-7 sm:h-8 sm:w-8"
                    ></img>
                    <img
                      src={postgre}
                      alt="PostgreSQL"
                      className="h-7 w-7 sm:h-8 sm:w-8"
                    ></img>
                  </div>
                </div>
              </a>
            </div>
          </div>
          <div className="overflow-hidden rounded-lg bg-gray-800 transition duration-300 hover:scale-105">
            <div className="relative hover:cursor-pointer">
              <a href="https://github.com/Mhmd7uLL/stupenPROYEK">
                <img src={sidoharjo} className="h-auto w-full" />
                <div className="absolute inset-0 flex flex-col justify-end bg-black/60 p-4">
                  <h4 className="mb-2 font-bold text-white">
                    Kelurahan Sidoharjo Website
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    <img
                      src={js}
                      alt="JavaScript"
                      className="h-7 w-7 sm:h-8 sm:w-8"
                    ></img>
                    <img
                      src={rt}
                      alt="React"
                      className="h-7 w-7 sm:h-8 sm:w-8"
                    ></img>
                    <img
                      src={bs}
                      alt="Bootstrap"
                      className="h-7 w-7 sm:h-8 sm:w-8"
                    ></img>
                    <img
                      src={node}
                      alt="Node"
                      className="h-7 w-7 sm:h-8 sm:w-8"
                    ></img>
                    <img
                      src={ex}
                      alt="Express"
                      className="h-7 w-7 sm:h-8 sm:w-8"
                    ></img>
                    <img
                      src={postgre}
                      alt="PostgreSQL"
                      className="h-7 w-7 sm:h-8 sm:w-8"
                    ></img>
                  </div>
                </div>
              </a>
            </div>
          </div>
          <div className="overflow-hidden rounded-lg bg-gray-800 transition duration-300 hover:scale-105">
            <div className="relative hover:cursor-pointer">
              <a href="https://github.com/Mhmd7uLL/siakadu">
                <img src={siakadu} className="h-auto w-full" />
                <div className="absolute inset-0 flex flex-col justify-end bg-black/60 p-4">
                  <h4 className="mb-2 font-bold text-white">
                    Sistem Akademik (SIAKAD)
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    <img
                      src={js}
                      alt="JavaScript"
                      className="h-7 w-7 sm:h-8 sm:w-8"
                    ></img>
                    <img
                      src={rt}
                      alt="React"
                      className="h-7 w-7 sm:h-8 sm:w-8"
                    ></img>
                    <img
                      src={bs}
                      alt="Bootstrap"
                      className="h-7 w-7 sm:h-8 sm:w-8"
                    ></img>
                    <img
                      src={node}
                      alt="Node"
                      className="h-7 w-7 sm:h-8 sm:w-8"
                    ></img>
                    <img
                      src={ex}
                      alt="Express"
                      className="h-7 w-7 sm:h-8 sm:w-8"
                    ></img>
                    <img
                      src={docker}
                      alt="Docker"
                      className="h-7 w-7 sm:h-8 sm:w-8"
                    ></img>
                    <img
                      src={postgre}
                      alt="PostgreSQL"
                      className="h-7 w-7 sm:h-8 sm:w-8"
                    ></img>
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Home;
