import Footer from "../../components/Footer.jsx";
import NavBar from "../../components/NavBar.jsx";

const Contact = () => {
  return (
    <div>
        <NavBar />
        <section className="bg-orange-50 min-h-screen pt-20 pb-10 px-4">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-5xl font-bold text-blue-950 mb-4">
            Contact Us
          </h1>

          <p className="text-blue-950 max-w-xl mx-auto">
            Have questions about tracking your investments?
            We are here to help you every step of the way.
          </p>
        </div>

        {/* Main Container */}
        <div className="grid grid-cols-1 md:grid-cols-5 bg-white rounded-2xl shadow-xl overflow-hidden">

          {/* Contact Information */}
          <div className="md:col-span-2 bg-blue-950 text-white p-8 md:p-10">

            <h2 className="text-2xl font-bold mb-4">
              Let's Talk
            </h2>

            <p className="text-blue-100 mb-10 leading-relaxed">
              We'd love to hear from you. Send us a message
              and we'll get back to you as soon as possible.
            </p>

            <div className="space-y-8">

              <div className="flex items-start gap-4">
                <div className="bg-orange-500 p-3 rounded-lg">
                  ✉
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Email Us</h3>
                  <p className="text-blue-200 text-sm">
                    support@yourwebsite.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-orange-500 p-3 rounded-lg">
                  ☎
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Call Us</h3>
                  <p className="text-blue-200 text-sm">
                    +234 XXX XXX XXXX
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-orange-500 p-3 rounded-lg">
                  ◷
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Working Hours</h3>
                  <p className="text-blue-200 text-sm">
                    Monday - Friday
                  </p>
                  <p className="text-blue-200 text-sm">
                    9:00 AM - 5:00 PM
                  </p>
                </div>
              </div>

            </div>

            <div className="mt-16 border-t border-blue-800 pt-6">
              <p className="text-blue-200 text-sm">
                Your investment journey matters to us.
                We're always ready to help.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="md:col-span-3 p-8 md:p-10">

            <h2 className="text-2xl font-bold text-blue-950 mb-2">
              Send Us a Message
            </h2>

            <p className="text-blue-950 text-sm mb-8">
              Fill in the form below and we'll respond shortly.
            </p>

            <form className="space-y-5">

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                <div>
                  <label className="block text-sm font-semibold text-blue-950 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your name"
                    required
                    className="w-full border border-blue-200 rounded-lg px-4 py-3 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-blue-950 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    required
                    className="w-full border border-blue-200 rounded-lg px-4 py-3 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                  />
                </div>

              </div>

              <div>
                <label className="block text-sm font-semibold text-blue-950 mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  placeholder="What is your message about?"
                  required
                  className="w-full border border-blue-200 rounded-lg px-4 py-3 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-blue-950 mb-2">
                  Your Message
                </label>
                <textarea
                  rows="5"
                  placeholder="Write your message here..."
                  required
                  className="w-full border border-blue-200 rounded-lg px-4 py-3 outline-none resize-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                />
              </div>

              <button
                type="submit"
                className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-3 rounded-lg transition duration-300 shadow-md"
              >
                Send Message →
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
    <Footer />
    </div>
    
  );
};

export default Contact;