export default function ContactUs() {

    return (
  
      <div className="max-w-6xl mx-auto px-6 py-12">
  
        <h1 className="text-3xl font-bold mb-6 text-black">
          Contact Us
        </h1>
  
        <p className="text-white-700 mb-8">
          If you have any questions or need support, feel free to contact us.
          Our team will get back to you as soon as possible.
        </p>
  
        <div className="grid md:grid-cols-2 gap-10">
  
          {/* Contact Info */}
          <div>
  
            <h2 className="text-xl font-semibold mb-4 text-white">
              Our Office
            </h2>
  
            <p className="text-white-600 mb-2">
              📍 MovieTime Pvt Ltd
            </p>
  
            <p className="text-white-600 mb-2">
              New Delhi, India
            </p>
  
            <p className="text-white-600 mb-2">
              📞 +91 98765 43210
            </p>
  
            <p className="text-white-600">
              📧 support@movietime.com
            </p>
  
          </div>
  
  
          {/* Contact Form */}
          <form className="space-y-4">
  
            <input
              type="text"
              placeholder="Your Name"
              className="border w-full p-3 rounded text-black"
            />
  
            <input
              type="email"
              placeholder="Your Email"
              className="border w-full p-3 rounded text-black"
            />
  
            <textarea
              placeholder="Your Message"
              rows="4"
              className="border w-full p-3 rounded text-black"
            ></textarea>
  
            <button className="bg-red-500 text-white px-6 py-3 rounded hover:bg-red-600">
              Send Message
            </button>
  
          </form>
  
        </div>
  
      </div>
  
    );
  }
  