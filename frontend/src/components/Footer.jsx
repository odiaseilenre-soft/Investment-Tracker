
function Footer() {
  return (
    <footer className="bg-blue-950 text-white px-6 py-10 mt-auto">
      <div className="max-w-6xl mx-auto">

        <div className="flex flex-col md:flex-row 
        justify-between items-start gap-8">

          {/* Brand */}
          <div className="max-w-md">
            <h2 className="text-3xl font-bold mb-3">
              Investment <span className="text-orange-500">Tracker</span>
            </h2>

            <p className="text-blue-200 text-base leading-relaxed">
              Making investment tracking simpler and
              more accessible. Monitor your investments,
              track performance and stay informed.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">
              Quick Links
            </h3>

            <ul className="space-y-2 text-blue-200">
              <li>
                <a href="/" className="hover:text-orange-500 transition">
                  Home
                </a>
              </li>
              <li>
                <a href="/about" className="hover:text-orange-500 transition">
                  About Us
                </a>
              </li>
              <li>
                <a href="/contact" className="hover:text-orange-500 transition">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">
              Get in Touch
            </h3>

            <p className="text-blue-200 mb-2">
              support@yourwebsite.com
            </p>

            <p className="text-blue-200">
              We're here to help you.
            </p>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-blue-800 mt-10 pt-6">

          <div className="flex flex-col md:flex-row
          justify-between items-center gap-4">

            <p className="text-sm text-blue-300 text-center">
              © 2026 Investment Tracker. All rights reserved.
            </p>

            <p className="text-sm text-blue-300">
              Built for smarter investment decisions.
            </p>

          </div>

        </div>

      </div>
    </footer>
  )
}

export default Footer;
