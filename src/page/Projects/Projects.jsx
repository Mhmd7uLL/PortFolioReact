// Importing assets for tech stack
import php from "../../assets/project-src/php.svg";
import postgre from "../../assets/project-src/postgre.png";
import html from "../../assets/project-src/html.svg";
import css from "../../assets/project-src/css.svg";
import docker from "../../assets/project-src/docker.svg";
import node from "../../assets/project-src/nodejs.svg";
import rt from "../../assets/project-src/react.svg";
import js from "../../assets/project-src/js.svg";
import bs from "../../assets/project-src/bs.svg";
import tw from "../../assets/project-src/tailwind.svg";
import github from "../../assets/contact/github.svg";
import ex from "../../assets/project-src/express.png";
import git from "../../assets/project-src/git.png";

// Importing project pics
import siakadu from "../../assets/siakadu.jpeg";
import Lumora from "../../assets/lumoraTech.png";
import Averra from "../../assets/averra.png";
import TehTea from "../../assets/tehtea.png";
import calc from "../../assets/calc.png";
import tictac from "../../assets/tic-tac-toe.png";
import porto from "../../assets/porto.png";
import catatB from "../../assets/catatan.png";

function Projects() {
  return (
    <div>
      <div className="mt-16 px-4 sm:px-6 lg:mt-30 lg:px-10 xl:px-20" id="tech-stack">
        <div className="flex flex-col items-start">
          <h3 className="text-sm sm:text-lg text-white">Tech</h3>
          <h1 className="text-3xl sm:text-4xl font-bold text-white">That i use</h1>
          <hr></hr>
          <div className="mt-2 h-1 w-20 bg-red-500"></div>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-4 text-white sm:grid-cols-3 xl:grid-cols-4">
          <div className="z-100 rounded-lg bg-gray-800 p-4 text-start transition duration-300 hover:scale-105 sm:p-6">
            <img src={js} alt="JavaScript" className="mb-4 h-12 w-12"></img>
            <h4 className="mb-2 font-bold">JavaScripts</h4>
            <p className="text-xs lg:text-base">Language that i learnt</p>
          </div>
          <div className="z-100 rounded-lg bg-gray-800 p-4 text-start transition duration-300 hover:scale-105 sm:p-6">
            <img src={rt} alt="React" className="mb-4 h-12 w-12"></img>
            <h4 className="mb-2 font-bold">React.Js</h4>
            <p className="text-xs lg:text-base">JavaScript library</p>
          </div>
          <div className="z-100 rounded-lg bg-gray-800 p-4 text-start transition duration-300 hover:scale-105 sm:p-6">
            <img src={node} alt="JavaScript" className="mb-4 h-12 w-12"></img>
            <h4 className="mb-2 font-bold">Node.Js</h4>
            <p className="text-xs lg:text-base">JavaScript Server runner</p>
          </div>
          <div className="z-100 rounded-lg bg-gray-800 p-4 text-start transition duration-300 hover:scale-105 sm:p-6">
            <img src={ex} alt="React" className="mb-4 h-12 w-12"></img>
            <h4 className="mb-2 font-bold">Express.Js</h4>
            <p className="text-xs lg:text-base">Backend Framework from Node Js</p>
          </div>
          <div className="z-100 rounded-lg bg-gray-800 p-4 text-start transition duration-300 hover:scale-105 sm:p-6">
            <img src={bs} alt="Bootstrap" className="mb-4 h-12 w-12"></img>
            <h4 className="mb-2 font-bold">Bootstrap</h4>
            <p className="text-xs lg:text-base">Easy to use</p>
          </div>
          <div className="z-100 rounded-lg bg-gray-800 p-4 text-start transition duration-300 hover:scale-105 sm:p-6">
            <img src={tw} alt="Tailwind CSS" className="mb-4 h-12 w-12"></img>
            <h4 className="mb-2 font-bold">Tailwind CSS</h4>
            <p className="text-xs lg:text-base">More Flexibel than Bootstrap</p>
          </div>
          <div className="z-100 rounded-lg bg-gray-800 p-4 text-start transition duration-300 hover:scale-105 sm:p-6">
            <img src={github} alt="GitHub" className="mb-4 h-12 w-12"></img>
            <h4 className="mb-2 font-bold">GitHub</h4>
            <p className="text-xs lg:text-base">Making repositories and saving the code</p>
          </div>
          <div className="z-100 rounded-lg bg-gray-800 p-4 text-start transition duration-300 hover:scale-105 sm:p-6">
            <img src={git} alt="GitHub" className="mb-4 h-12 w-12"></img>
            <h4 className="mb-2 font-bold">Git</h4>
            <p className="text-xs lg:text-base">Version Control System (VCS)</p>
          </div>
        </div>
      </div>
      <div id="projects">
        <div className="mt-24 px-4 sm:px-6 lg:mt-48 lg:px-10 xl:px-20">
          <div className="flex flex-col items-start">
            <h3 className="text-sm sm:text-lg text-white">My</h3>
            <h1 className="text-3xl sm:text-4xl font-bold text-white">Projects</h1>
            <hr></hr>
            <div className="mt-2 h-1 w-20 bg-red-500"></div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 text-white md:grid-cols-2">
            <div className="overflow-hidden rounded-lg bg-gray-800 transition duration-300 hover:scale-105">
              <div className="relative hover:cursor-pointer">
                <a href="https://github.com/Mhmd7uLL/catatan-belanja">
                  <img src={catatB} className="h-auto w-full" />
                  <div className="absolute inset-0 flex flex-col justify-end bg-black/60 p-4">
                    <h4 className="mb-2 font-bold text-white">Catatan Belanja</h4>
                    <div className="flex flex-wrap gap-2">
                      <img src={js} alt="JavaScript" className="h-7 w-7 sm:h-10 sm:w-10"></img>
                      <img src={rt} alt="React" className="h-7 w-7 sm:h-10 sm:w-10"></img>
                      <img src={node} alt="NodeJS" className="h-7 w-7 sm:h-10 sm:w-10"></img>
                      <img src={ex} alt="NodeJS" className="h-7 w-7 sm:h-10 sm:w-10"></img>
                    </div>
                    <p className="mt-2 text-xs sm:text-sm text-gray-200">
                      Simple shopping list. It's basically just the frontend, but I added simple backend server.
                    </p>
                  </div>
                </a>
              </div>
            </div>
            <div className="overflow-hidden rounded-lg bg-gray-800 transition duration-300 hover:scale-105">
              <div className="relative hover:cursor-pointer">
                <a href="https://github.com/Mhmd7uLL/PortFolioReact">
                  <img src={porto} className="h-auto w-full" />
                  <div className="absolute inset-0 flex flex-col justify-end bg-black/60 p-4">
                    <h4 className="mb-2 font-bold text-white">Portfolio</h4>
                    <div className="flex flex-wrap gap-2">
                      <img src={js} alt="JavaScript" className="h-7 w-7 sm:h-10 sm:w-10"></img>
                      <img src={rt} alt="React" className="h-7 w-7 sm:h-10 sm:w-10"></img>
                      <img src={tw} alt="Tailwind CSS" className="h-7 w-7 sm:h-10 sm:w-10"></img>
                    </div>
                    <p className="mt-2 text-xs sm:text-sm text-gray-200">
                      My Portfolio website
                    </p>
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
                      Academic System (Siakadu)
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      <img src={js} alt="JavaScript" className="h-7 w-7 sm:h-10 sm:w-10"></img>
                      <img src={rt} alt="React" className="h-7 w-7 sm:h-10 sm:w-10"></img>
                      <img src={bs} alt="Bootstrap" className="h-7 w-7 sm:h-10 sm:w-10"></img>
                      <img src={node} alt="NodeJS" className="h-7 w-7 sm:h-10 sm:w-10"></img>
                      <img src={ex} alt="NodeJS" className="h-7 w-7 sm:h-10 sm:w-10"></img>
                      <img src={docker} alt="Docker" className="h-7 w-7 sm:h-10 sm:w-10"></img>
                      <img src={postgre} alt="PostgreSQL" className="h-7 w-7 sm:h-10 sm:w-10"></img>
                    </div>
                    <p className="mt-2 text-xs sm:text-sm text-gray-200">
                      Academic Information System. Final Term Project that i made with my team. Also my role as Frontend.
                    </p>
                  </div>
                </a>
              </div>
            </div>
            <div className="overflow-hidden rounded-lg bg-gray-800 transition duration-300 hover:scale-105">
              <div className="relative hover:cursor-pointer">
                <a href="https://github.com/Mhmd7uLL/LumoraTech-store">
                  <img src={Lumora} className="h-auto w-full" />
                  <div className="absolute inset-0 flex flex-col justify-end bg-black/60 p-4">
                    <h4 className="mb-2 font-bold text-white">Lumora Tech</h4>
                    <div className="flex flex-wrap gap-2">
                      <img src={html} alt="React" className="h-7 w-7 sm:h-10 sm:w-10"></img>
                      <img src={css} alt="Bootstrap" className="h-7 w-7 sm:h-10 sm:w-10"></img>
                      <img src={js} alt="Tailwind CSS" className="h-7 w-7 sm:h-10 sm:w-10"></img>
                      <img src={php} alt="PostgreSQL" className="h-7 w-7 sm:h-10 sm:w-10"></img>
                    </div>
                    <p className="mt-2 text-xs sm:text-sm text-gray-200">
                      Online E-commerce that sells various tech products. Such
                      as laptop, computer, and accessories.
                    </p>
                  </div>
                </a>
              </div>
            </div>
            <div className="overflow-hidden rounded-lg bg-gray-800 transition duration-300 hover:scale-105">
              <div className="relative hover:cursor-pointer">
                <a href="https://github.com/Mhmd7uLL/AverraStore-Prototype">
                  <img src={Averra} className="h-auto w-full" />
                  <div className="absolute inset-0 flex flex-col justify-end bg-black/60 p-4">
                    <h4 className="mb-2 font-bold text-white">Averra Store</h4>
                    <div className="flex flex-wrap gap-2">
                      <img src={html} alt="React" className="h-7 w-7 sm:h-10 sm:w-10"></img>
                      <img src={css} alt="Bootstrap" className="h-7 w-7 sm:h-10 sm:w-10"></img>
                      <img src={js} alt="Tailwind CSS" className="h-7 w-7 sm:h-10 sm:w-10"></img>
                    </div>
                    <p className="mt-2 text-xs sm:text-sm text-gray-200">
                      Online E-commerce that sells various in-game items from
                      any games.
                    </p>
                  </div>
                </a>
              </div>
            </div>
            <div className="overflow-hidden rounded-lg bg-gray-800 transition duration-300 hover:scale-105">
              <div className="relative hover:cursor-pointer">
                <a href="https://github.com/Mhmd7uLL/TehTea-SimpleTeaStore">
                  <img src={TehTea} className="h-auto w-full" />
                  <div className="absolute inset-0 flex flex-col justify-end bg-black/60 p-4">
                    <h4 className="mb-2 font-bold text-white">TehTea</h4>
                    <div className="flex flex-wrap gap-2">
                      <img src={html} alt="React" className="h-7 w-7 sm:h-10 sm:w-10"></img>
                      <img src={css} alt="Bootstrap" className="h-7 w-7 sm:h-10 sm:w-10"></img>
                      <img src={js} alt="Tailwind CSS" className="h-7 w-7 sm:h-10 sm:w-10"></img>
                    </div>
                    <p className="mt-2 text-xs sm:text-sm text-gray-200">
                      Online Tea Shop that sells various tea and some drinks
                      products.
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-6 px-4 text-white sm:px-6 md:grid-cols-2 lg:px-10 xl:px-20">
          <div className="overflow-hidden rounded-lg bg-gray-800 transition duration-300 hover:scale-105">
            <div className="relative hover:cursor-pointer">
              <a href="https://calculator-three-kappa-81.vercel.app/">
                <img src={calc} className="h-auto w-full" />
                <div className="absolute inset-0 flex flex-col justify-end bg-black/60 p-4">
                  <h4 className="mb-2 font-bold text-white">Calculator</h4>
                  <div className="flex flex-wrap gap-2">
                    <img src={html} alt="html" className="h-7 w-7 sm:h-10 sm:w-10"></img>
                    <img src={css} alt="cs" className="h-7 w-7 sm:h-10 sm:w-10"></img>
                  </div>
                  <p className="mt-2 text-xs sm:text-sm text-gray-200">
                    Simple calculator project
                  </p>
                </div>
              </a>
            </div>
          </div>
          <div className="overflow-hidden rounded-lg bg-gray-800 transition duration-300 hover:scale-105">
            <div className="relative hover:cursor-pointer">
              <a href="https://mhmd7ull.github.io/TicTacToe/">
                <img src={tictac} className="h-auto w-full" />
                <div className="absolute inset-0 flex flex-col justify-end bg-black/60 p-4">
                  <h4 className="mb-2 font-bold text-white">Tic Tac Toe</h4>
                  <div className="flex flex-wrap gap-2">
                    <img src={html} alt="html" className="h-7 w-7 sm:h-10 sm:w-10"></img>
                    <img src={css} alt="css" className="h-7 w-7 sm:h-10 sm:w-10"></img>
                    <img src={js} alt="javascript" className="h-7 w-7 sm:h-10 sm:w-10"></img>
                  </div>
                  <p className="mt-2 text-xs sm:text-sm text-gray-200">
                    Simple JS Tic Tac Toe game
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Projects;
