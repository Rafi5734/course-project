const DUMMY_IMAGE_URL =
  "https://placehold.co/700x380/222222/ffffff?text=Golang+Course+Banner";

export default function RelatedCourses() {
  const course = {
    title: "Golang Backend Development Mastery Live Course",
    instructor: "S M Shahriar Islam",
    designation: "Department Manager, DevOps at CP Axtra",
    currentPrice: "8000 TK",
    oldPrice: "12000 TK",
    batch: "Batch-1",
    rating: 0,
    ratingCount: 0,
    students: "500+",
    description:
      "প্রতিদিনের ride-sharing, food delivery বা fintech apps'এর main - ব্যাকএন্ড ডেভলপমেন্টে। আমাদের...", // Bengali/mixed text placeholder
  };
  return (
    <section className="bg-gray-900 py-12 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight text-white mb-8">
          Related Courses
        </h2>

        {/* Course Card Grid Container (For responsiveness) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Single Course Card */}
          <div className="max-w-md bg-gray-800 rounded-xl overflow-hidden shadow-2xl transition duration-300 hover:shadow-cyan-500/50 hover:ring-2 ring-cyan-500">
            {/* Image Container with Badges */}
            <div className="relative">
              <img
                className="w-full h-auto object-cover"
                src={DUMMY_IMAGE_URL}
                alt={course.title}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src =
                    "https://placehold.co/700x380/222222/ffffff?text=Error+Loading+Image";
                }}
              />

              {/* Online Live Course Badge (Top Left) */}
              <div className="absolute top-0 left-0 mt-3 ml-3 p-1.5 px-3 rounded-md text-xs font-semibold text-white bg-purple-600/90 backdrop-blur-sm shadow-md">
                <span className="text-xs mr-1 animate-pulse">🔴</span> LIVE
                COURSE
              </div>
            </div>

            {/* Card Content */}
            <div className="p-6">
              {/* Price and Batch Row */}
              <div className="flex items-center justify-between mb-4 mt-2">
                {/* Batch Badge (Green Ribbon Style) */}
                <div className="relative py-1 px-3 bg-emerald-600 text-white text-xs font-bold uppercase rounded-r-lg shadow-md before:content-[''] before:absolute before:left-0 before:top-0 before:w-1 before:h-full before:bg-emerald-700">
                  {course.batch}
                </div>

                {/* Price Display */}
                <div className="flex items-center space-x-2">
                  <span className="text-xl font-extrabold text-white">
                    {course.currentPrice}
                  </span>
                  <span className="text-sm font-medium text-gray-500 line-through">
                    {course.oldPrice}
                  </span>
                </div>
              </div>

              {/* Course Title */}
              <h3 className="text-2xl font-bold text-white mb-2 leading-tight">
                {course.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-400 mb-4 h-12 overflow-hidden">
                {course.description}
              </p>

              {/* Instructor (Not explicit in image, but good practice) 
                 <div className="text-xs text-gray-400 mb-4">
                     <p className="font-semibold text-gray-300">{course.instructor}</p>
                     <p className="text-gray-500">{course.designation}</p>
                 </div> 
              */}

              {/* Ratings and Student Count Row */}
              <div className="flex items-center justify-between mb-6 border-t border-gray-700 pt-4">
                <div className="flex items-center space-x-1">
                  {/* Star Icons */}
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={`w-4 h-4 ${
                        i < course.rating ? "text-yellow-400" : "text-gray-600"
                      }`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.817 2.042a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.817-2.042a1 1 0 00-1.175 0l-2.817 2.042c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                  <span className="ml-2 text-sm text-gray-400">
                    {course.rating} ({course.ratingCount})
                  </span>
                </div>

                <div className="flex items-center text-gray-400 text-sm">
                  {/* Students Icon */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 mr-1.5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path d="M7 10a1 1 0 011-1h4a1 1 0 110 2H8a1 1 0 01-1-1zm1 3a1 1 0 100 2h4a1 1 0 100-2H8z" />
                    <path d="M2 5a2 2 0 012-2h4a2 2 0 012 2v2a2 2 0 01-2 2H4a2 2 0 01-2-2V5zm12 0a2 2 0 012-2h4a2 2 0 012 2v2a2 2 0 01-2 2h-4a2 2 0 01-2-2V5z" />
                  </svg>
                  <span>{course.students} Students</span>
                </div>
              </div>

              {/* View Details Button */}
              <button
                type="button"
                className="w-full rounded-lg bg-cyan-500 px-6 py-3 text-base font-semibold text-white shadow-lg hover:bg-cyan-400 transition duration-150 focus:outline-none focus:ring-4 focus:ring-cyan-500/50"
              >
                View Details
              </button>
            </div>
          </div>

          {/* You can duplicate the card component here for a full related courses display */}
          <div className="hidden sm:block">
            {/* Another card goes here... */}
          </div>
          <div className="hidden lg:block">
            {/* Another card goes here... */}
          </div>
        </div>
      </div>
    </section>
  );
}
