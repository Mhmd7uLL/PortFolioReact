import github from "../../assets/contact/github.svg";
import linkedin from "../../assets/contact/linkedin.svg";

function Contact() {
  return (
    <div className="relative z-10 mt-16 px-4 sm:px-6 lg:mt-30 lg:px-10 xl:px-20">
      <div className="flex flex-col items-start">
        <h3 className="text-sm sm:text-lg text-white">Get in</h3>
        <h1 className="text-3xl sm:text-4xl font-bold text-white">Touch</h1>
        <hr></hr>
        <div className="mt-2 h-1 w-20 bg-red-500"></div>
      </div>

      <div className="mb-40 mt-10">
        <p className="text-xs lg:text-lg text-gray-100">
          Feel free to reach me out at : <br></br>
        </p>
        <p className="mt-6 text-lg font-semibold text-red-500">
          muhammadjulian254@gmail.com
        </p>
        <br></br>
        <p className="text-xs lg:text-lg text-gray-100">
          You can also connect with me on some of platforms here:
        </p>
        <div>
          <a
            className="flex flex-row items-center w-10"
            href="https://github.com/mhmd7ull"
          >
            <img src={github} className="mr-4 mt-4 h-10 w-10" />
            <p className="mt-5 text-xs lg:text-lg text-red-100">GitHub</p>
          </a>
          <a
            className="flex flex-row items-center w-10"
            href="https://www.linkedin.com/in/Mhmd7ull/"
          >
            <img src={linkedin} className="mr-4 mt-4 h-10 w-10" />
            <p className="mt-5 text-xs lg:text-lg text-red-100">LinkedIn</p>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Contact;
