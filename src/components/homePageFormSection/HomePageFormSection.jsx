import { useState } from "react";

const Header = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex justify-between items-center">
        {/* Logo/Brand */}
        <div className="flex items-center space-x-2">
          {/* Using a simple heart icon placeholder for the interactivecares logo */}
          <svg
            className="w-8 h-8 text-blue-500"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
              clipRule="evenodd"
            />
          </svg>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-3">
          {/* Search Icon */}
          <button className="p-2 text-gray-600 hover:text-blue-600 rounded-full transition duration-150">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </button>

          {/* Login Button */}
          <button className="px-4 py-2 bg-green-500 text-white font-semibold rounded-lg shadow-md hover:bg-green-600 transition duration-150 hidden sm:block">
            Login
          </button>

          {/* Menu Icon */}
          <button className="p-2 text-gray-600 hover:text-blue-600 rounded-full transition duration-150">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default function HomePageFormSection() {
  const [countdown, setCountdown] = useState({
    days: "05",
    hours: "01",
    minutes: "40",
    seconds: "42",
  });

  // Placeholder for the instructor image URL
  const instructorImageUrl =
    "https://placehold.co/100x100/3B82F6/ffffff?text=Instructor";

  // Mock data for the registration image/graphic
  const registrationGraphic = {
    // title: "How to Develop Microservices with Golang",
    instructor: "Md. Shahriar Islam",
    date: "01.01.2024",
    time: "20:00",
  };
  return (
    <>
      <Header />

      <div className="min-h-screen bg-[#F6FBFF] pt-16 pb-10 relative overflow-hidden">
        {/* Background/Header Section - Blue Gradient */}
        <div className="absolute top-0 left-0 right-0 h-[300px] bg-gradient-to-r from-blue-500 Nto-cyan-500">
          {/* Placeholder for the blue wave/graphic design at the bottom of the header */}
          <svg
            className="absolute bottom-0 left-0 w-full h-auto text-[#F6FBFF]"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1440 450"
          >
            <path
              fill="currentColor"
              fillOpacity="1"
              d="M0,64L60,74.7C120,85,240,107,360,117.3C480,128,600,128,720,128C840,128,960,128,1080,149.3C1200,171,1320,213,1380,234.7L1440,256L1440,0L1380,0C1320,0,1200,0,1080,0C960,0,840,0,720,0C600,0,480,0,360,0C240,0,120,0,60,0L0,0Z"
            ></path>
          </svg>
        </div>

        {/* Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Title Section */}
          <header className="text-white mb-8 mt-10 md:mt-16">
            <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">
              Free Webinar On How to <br className="hidden sm:block" /> Develop
              Microservices <br className="hidden sm:block" /> with **Golang**
            </h1>
          </header>

          {/* Card Section */}
          <div className="bg-white rounded-xl shadow-2xl p-6 sm:p-8 lg:p-10">
            {/* Registration Status */}
            <div className="text-center mb-6">
              <p className="text-xl sm:text-2xl font-bold text-gray-800">
                Register for **Free** Now!
              </p>
              <p className="text-md sm:text-lg text-gray-600 mt-2">
                <span className="font-extrabold text-blue-600">112+</span>{" "}
                people have already signed up!
              </p>
            </div>

            {/* Countdown Timer */}
            <div className="flex justify-center space-x-3 sm:space-x-5 mb-8">
              {Object.entries(countdown).map(([label, value]) => (
                <div key={label} className="flex flex-col items-center">
                  <div className="bg-blue-600 text-white text-3xl sm:text-4xl font-extrabold p-3 sm:p-4 rounded-lg min-w-[70px] sm:min-w-[80px] text-center shadow-lg">
                    {value}
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-gray-500 mt-1 capitalize">
                    {label}
                  </span>
                </div>
              ))}
            </div>

            {/* Instructor & Webinar Graphic (Stylized Placeholder) */}
            <div className="flex justify-center mb-10">
              <div className="relative rounded-lg w-full max-w-xl shadow-xl overflow-hidden">
                <div className="h-48 bg-gradient-to-br from-blue-100 to-white flex flex-col justify-end p-4">
                  <p className="text-lg font-bold text-gray-800">
                    Free Workshop
                  </p>
                  <h2 className="text-2xl font-extrabold text-blue-700">
                    {registrationGraphic.title}
                  </h2>
                </div>

                {/* Instructor Block (Simplified) */}
                <div className="absolute bottom-0 right-0 p-4 flex items-end space-x-3 bg-white bg-opacity-90 backdrop-blur-sm rounded-tl-xl shadow-lg">
                  <img
                    src={instructorImageUrl}
                    alt="Instructor"
                    className="w-12 h-12 rounded-full object-cover ring-2 ring-blue-500"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src =
                        "https://placehold.co/100x100/3B82F6/ffffff?text=I";
                    }}
                  />
                  <div>
                    <p className="text-sm font-semibold text-gray-800">
                      {registrationGraphic.instructor}
                    </p>
                    <p className="text-xs text-gray-500">
                      Expert Golang Developer
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Input Form Fields */}
            <form className="max-w-md mx-auto space-y-4">
              {/* Name Field (Existing) */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-semibold text-gray-700 mb-1"
                >
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  defaultValue="John Doe"
                  placeholder="John Doe"
                  className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-base transition duration-150"
                />
              </div>

              {/* Email Field (New) */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-gray-700 mb-1"
                >
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="example@email.com"
                  className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-base transition duration-150"
                />
              </div>

              {/* Phone Number Field (Existing) */}
              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-semibold text-gray-700 mb-1"
                >
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="e.g., +880 17XXXXXXXX"
                  className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-base transition duration-150"
                />
              </div>

              {/* Institution/Office Field (New) */}
              <div>
                <label
                  htmlFor="institution"
                  className="block text-sm font-semibold text-gray-700 mb-1"
                >
                  Institution / Office Name
                </label>
                <input
                  type="text"
                  id="institution"
                  name="institution"
                  placeholder="Your Institution / Office Name"
                  className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-base transition duration-150"
                />
              </div>

              {/* Survey Question Field (New) */}
              <div>
                <label
                  htmlFor="survey"
                  className="block text-sm font-semibold text-gray-700 mb-1"
                >
                  Are you interested in learning Golang for Backend Development?
                </label>
                <input
                  type="text"
                  id="survey"
                  name="survey"
                  placeholder="Give your opinion"
                  className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-base transition duration-150"
                />
              </div>

              {/* Registration Button */}
              <div className="pt-2 text-center">
                <button
                  type="submit"
                  className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-lg shadow-xl transition duration-300 transform hover:scale-[1.01]"
                >
                  Complete Registration
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
