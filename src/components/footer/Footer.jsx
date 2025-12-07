const MapPin = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M20 10c0 6-8 10-8 10s-8-4-8-10a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const Mail = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const Phone = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 3.08 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const Linkedin = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const Instagram = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.5" y1="6.5" y2="6.5" />
  </svg>
);

const Facebook = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const Youtube = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M2.5 17.5c0-.98.81-1.75 1.79-1.75h15.42c.98 0 1.79.77 1.79 1.75s-.81 1.75-1.79 1.75H4.29c-.98 0-1.79-.77-1.79-1.75z" />
    <path d="M12 11.5l5.5-3.5L12 4.5 6.5 8l5.5 3.5z" />
  </svg>
);

const CheckCircle = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <path d="m9 11 3 3L22 4" />
  </svg>
);
export default function Footer() {
  const quickLinks = [
    { name: "Courses", href: "#" },
    { name: "Halal Investment", href: "#" },
    { name: "Hire Talents", href: "#" },
    { name: "Affiliation", href: "#" },
    { name: "Career", href: "#" },
  ];

  const contactInfo = [
    {
      icon: MapPin,
      title: "Head office",
      details: "1/E2, Adabor, Mohammadpur, Dhaka-1207",
    },
    {
      icon: MapPin,
      title: "Learning Center",
      details:
        "Khan ABC Tradeplex, Level #7, House #57, Road #02, Dhanmondi 2, Dhaka-1209",
    },
    {
      icon: Mail,
      title: "operations@interactivecares.com",
      details: null,
    },
    {
      icon: Phone,
      title: "01958-622155",
      details: null,
    },
  ];

  const socialLinks = [
    { icon: Linkedin, name: "LinkedIn", color: "bg-blue-600", href: "#" },
    { icon: Instagram, name: "Instagram", color: "bg-pink-600", href: "#" },
    { icon: Facebook, name: "Facebook", color: "bg-blue-700", href: "#" },
    { icon: Youtube, name: "YouTube", color: "bg-red-600", href: "#" },
  ];

  // Dummy Payment Icons (using placeholder images for visual fidelity)
  const paymentIcons = [
    "https://placehold.co/60x40/ffffff/000000?text=Kash",
    "https://placehold.co/60x40/ffffff/000000?text=Mastercard",
    "https://placehold.co/60x40/ffffff/000000?text=Visa",
  ];
  return (
    <footer className="bg-[#0e272a] text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-16">
          {/* Column 1: Logo & Description */}
          <div>
            <div className="flex items-center mb-4">
              {/* Using a simple placeholder for the Logo. Replace with your actual logo */}
              <div className="text-3xl font-bold text-white tracking-widest">
                <span className="text-cyan-400">Interactive</span>CARES
              </div>
            </div>
            <p className="text-sm text-gray-400 mb-6">
              Interactive Cares is Bangladesh's leading Upskilling & Job
              Placement Platform
            </p>

            {/* Social Links */}
            <div className="flex space-x-3 mb-6">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-10 h-10 flex items-center justify-center rounded-lg shadow-lg ${link.color} text-white transition hover:opacity-80`}
                  title={link.name}
                >
                  <link.icon className="w-5 h-5" />
                </a>
              ))}
            </div>

            {/* App Download Links */}
            <h4 className="text-sm font-semibold text-gray-300 mb-3">
              Download our App
            </h4>
            <div className="flex space-x-2">
              <img
                src="https://placehold.co/120x40/000000/ffffff?text=GET+IT+ON+Google+Play"
                alt="Get it on Google Play"
                className="h-10 w-auto rounded-md"
              />
              {/* You can add an Apple store icon here if needed */}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-6">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-gray-400 hover:text-cyan-400 transition text-base"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Us */}
          <div className="md:col-span-1 lg:col-span-1">
            <h3 className="text-xl font-semibold text-white mb-6">
              Contact Us
            </h3>
            <div className="space-y-6">
              {contactInfo.map((item, index) => (
                <div key={index} className="flex">
                  <item.icon className="w-5 h-5 text-cyan-400 mr-3 mt-1 flex-shrink-0" />
                  <div className="text-sm">
                    {item.details ? (
                      <p className="font-semibold text-white mb-0.5">
                        {item.title}
                      </p>
                    ) : null}
                    <p className="text-gray-400 leading-relaxed">
                      {item.details || item.title}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 4: Secure Payment & Acceptance */}
          <div>
            {/* Secured Payment Box */}
            <div className="bg-emerald-600 p-4 rounded-lg shadow-xl mb-8">
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-7 h-7 text-white flex-shrink-0" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-white">
                    Guaranteed
                  </p>
                  <p className="text-xl font-bold text-white">SECURE PAYMENT</p>
                </div>
              </div>
            </div>

            <div className="flex items-center text-sm text-gray-400 mb-6">
              <CheckCircle className="w-4 h-4 text-emerald-500 mr-2 flex-shrink-0" />
              No hidden charges required.
            </div>

            <h4 className="text-xl font-semibold text-white mb-4">We Accept</h4>
            <div className="flex flex-wrap gap-3">
              {paymentIcons.map((src, index) => (
                <img
                  key={index}
                  src={src}
                  alt="Payment Method"
                  className="h-8 w-auto border border-gray-700/50 rounded-md p-1 bg-white"
                />
              ))}
            </div>
          </div>
        </div>

        {/* Separator and Bottom Bar */}
        <div className="mt-16 border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <div className="space-x-4 mb-4 md:mb-0">
            <a href="#" className="hover:text-cyan-400">
              Terms & Conditions
            </a>
            <span>|</span>
            <a href="#" className="hover:text-cyan-400">
              Privacy policy
            </a>
          </div>
          <p>&copy; 2025 All Rights Reserved to Interactive Cares</p>
        </div>
      </div>
    </footer>
  );
}
