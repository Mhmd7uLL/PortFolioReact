import { Link } from "react-router-dom";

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
import mygambar from "../assets/self-photo/me.webp";
import catatB from "../assets/catatan.png";

function Home() {
  return (
    <main className="px-6 lg:px-30">
      <header
        className="py-25"
      >
        <div className="max-w-2xl text-center lg:text-left">
          <h1 className="z-10 mb-4 text-4xl font-light leading-tight sm:text-6xl lg:text-8xl">
            Hello!, I'm<br></br>
            <span className="font-medium">Julian</span>
          </h1>
          <p className="mx-auto text-sm max-w-xl text-justify text-gray-300 sm:text-lg lg:mx-0">
            Full time student from Surabaya State University, majoring in Informatics
            Engineering. Passionate in Software Development.
          </p>
          <a
            className="mt-4 text-sm inline-block text-gray-400 hover:underline lg:text-base"
            href="https://drive.google.com/file/d/1oDWerDEy-yetc81ZvFDMXbpc3ueuyf9x/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
          >
            <h3>See my CV here ↗</h3>
          </a>
          <div className="relative z-10 mt-5 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <button className="text-sm rounded-md border-2 border-[#169976] px-4 py-2 text-white transition duration-300 hover:cursor-pointer hover:bg-[#169976] lg:text-base">
              <Link to="/about">Get to know more about me</Link>
            </button>
            <button className="text-sm rounded-md border-2 border-[#169976] px-4 py-2 text-white transition duration-300 hover:cursor-pointer hover:bg-[#169976] lg:text-base">
              <Link to="/contact">Contact me</Link>
            </button>
          </div>
        </div>
      </header>

      <div className="">
        <div className="flex flex-col items-start">
          <h3 className="text-sm sm:text-lg text-white">Featured</h3>
          <h1 className="text-3xl sm:text-4xl font-bold text-white">Projects</h1>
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
              <a href="https://github.com/Mhmd7uLL/siakadu">
                <img src={siakadu} className="h-auto w-full" />
                <div className="absolute inset-0 flex flex-col justify-end bg-black/60 p-4">
                  <h4 className="mb-2 font-bold text-white">
                    CegahScam
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    <img src={js} alt="JavaScript" className="h-7 w-7 sm:h-8 sm:w-8"></img>
                    <img src={rt} alt="React" className="h-7 w-7 sm:h-8 sm:w-8"></img>
                    <img src={bs} alt="Bootstrap" className="h-7 w-7 sm:h-8 sm:w-8"></img>
                    <img src={node} alt="Node" className="h-7 w-7 sm:h-8 sm:w-8"></img>
                    <img src={ex} alt="Express" className="h-7 w-7 sm:h-8 sm:w-8"></img>
                    <img src={docker} alt="Docker" className="h-7 w-7 sm:h-8 sm:w-8"></img>
                    <img src={postgre} alt="PostgreSQL" className="h-7 w-7 sm:h-8 sm:w-8"></img>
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
                    Kelurahan Sidoharjo Website
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    <img src={js} alt="JavaScript" className="h-7 w-7 sm:h-8 sm:w-8"></img>
                    <img src={rt} alt="React" className="h-7 w-7 sm:h-8 sm:w-8"></img>
                    <img src={bs} alt="Bootstrap" className="h-7 w-7 sm:h-8 sm:w-8"></img>
                    <img src={node} alt="Node" className="h-7 w-7 sm:h-8 sm:w-8"></img>
                    <img src={ex} alt="Express" className="h-7 w-7 sm:h-8 sm:w-8"></img>
                    <img src={docker} alt="Docker" className="h-7 w-7 sm:h-8 sm:w-8"></img>
                    <img src={postgre} alt="PostgreSQL" className="h-7 w-7 sm:h-8 sm:w-8"></img>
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
                    <img src={js} alt="JavaScript" className="h-7 w-7 sm:h-8 sm:w-8"></img>
                    <img src={rt} alt="React" className="h-7 w-7 sm:h-8 sm:w-8"></img>
                    <img src={bs} alt="Bootstrap" className="h-7 w-7 sm:h-8 sm:w-8"></img>
                    <img src={node} alt="Node" className="h-7 w-7 sm:h-8 sm:w-8"></img>
                    <img src={ex} alt="Express" className="h-7 w-7 sm:h-8 sm:w-8"></img>
                    <img src={docker} alt="Docker" className="h-7 w-7 sm:h-8 sm:w-8"></img>
                    <img src={postgre} alt="PostgreSQL" className="h-7 w-7 sm:h-8 sm:w-8"></img>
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
