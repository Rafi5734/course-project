import React from "react";

export default function CourseBluePrintSection() {
  return (
    <section className="bg-gray-900 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative isolate overflow-hidden bg-blue-700 p-8 sm:p-12 md:rounded-3xl shadow-2xl">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
            {/* Left Content Column */}
            <div className="relative">
              {/* "Course Blueprint" Badge */}
              <div className="inline-flex items-center justify-center rounded-lg bg-blue-800 px-4 py-2 text-sm font-semibold text-white mb-6">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-book-open-check-icon lucide-book-open-check"
                >
                  <path d="M12 21V7" />
                  <path d="m16 12 2 2 4-4" />
                  <path d="M22 6V4a1 1 0 0 0-1-1h-5a4 4 0 0 0-4 4 4 4 0 0 0-4-4H3a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h6a3 3 0 0 1 3 3 3 3 0 0 1 3-3h6a1 1 0 0 0 1-1v-1.3" />
                </svg>
                <p className="ms-2">Course Blueprint</p>
              </div>

              {/* Main Text */}
              <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Golang Backend <br />
                Development <br />
                Mastery Live Course <br />
                (Guidelines)
              </h2>

              <p className="mt-4 text-lg leading-8 text-blue-200">
                Download the guidelines for FREE!
              </p>

              {/* Download Button */}
              <div className="mt-10 flex">
                <a
                  href="#"
                  className="rounded-lg bg-emerald-600 px-6 py-3 text-base font-semibold text-white shadow-md hover:bg-emerald-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 transition duration-150"
                >
                  Free Download Now
                </a>
              </div>
            </div>

            {/* Right Image/Document Column (Mockup) */}
            <div className="relative flex justify-center lg:justify-end">
              {/* Document Mockup - Use an image tag here in a real project for the actual graphic */}
              <div className="relative h-64 w-64 md:h-80 md:w-80 transform scale-100">
                {/* Paper 1 (Back) */}
                <div className="absolute top-0 right-0 h-full w-full bg-white rounded-lg shadow-xl border border-gray-100 transform rotate-6 translate-x-4 opacity-75"></div>
                {/* Paper 2 (Front) */}
                <div className="absolute top-0 right-0 h-full w-full bg-white rounded-lg shadow-2xl border border-gray-200 p-6">
                  {/* Mock content lines */}
                  <div className="h-2 w-4/5 bg-gray-300 rounded-full my-4"></div>
                  <div className="h-2 w-full bg-gray-200 rounded-full my-4"></div>
                  <div className="h-2 w-11/12 bg-gray-200 rounded-full my-4"></div>
                  <div className="h-2 w-3/4 bg-gray-200 rounded-full my-4"></div>
                  <div className="h-2 w-full bg-gray-200 rounded-full my-4"></div>
                  <div className="h-2 w-10/12 bg-gray-200 rounded-full my-4"></div>
                  <div className="h-2 w-2/3 bg-gray-200 rounded-full my-4"></div>

                  {/* FREE Sticker */}
                  <div className="absolute top-0 right-0 transform translate-x-1/4 -translate-y-1/4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-yellow-400 text-sm font-bold text-gray-800 shadow-lg ring-4 ring-blue-700">
                      FREE
                    </div>
                  </div>

                  {/* PDF Icon */}
                  <div className="absolute bottom-4 right-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-600/90 text-white shadow-lg border-2 border-white/50">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6 text-white"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 10a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1-4a1 1 0 100 2h6a1 1 0 100-2H7z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
