import { useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import emailjs from "@emailjs/browser";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);
    setNotification("");

    emailjs
      .send(
        "service_47465l1",
        "template_prtz76j",
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
        },
        "LMmiAWQn_wRVFwmCb"
      )
      .then(() => {
        setNotification("✅ Message sent successfully!");

        setFormData({
          name: "",
          email: "",
          message: "",
        });

        setLoading(false);

        setTimeout(() => setNotification(""), 4000);
      })
      .catch((err) => {
        console.error("EmailJS error:", err);
        setNotification("❌ Failed to send message. Please try again.");
        setLoading(false);

        setTimeout(() => setNotification(""), 4000);
      });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section
      id="contact"
      className="py-20 bg-gradient-to-b from-white to-yellow-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="mb-4 text-gray-900">Let's Work Together</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Ready to start your next project? Get in touch with us to discuss
            how we can help bring your vision to life.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">

          {/* Contact Information */}

          <div className="space-y-8">

            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <h3 className="mb-6 text-gray-900">Get in Touch</h3>

              <div className="space-y-6">

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-100 to-yellow-100 rounded-xl flex items-center justify-center">
                    <Mail className="w-6 h-6 text-amber-600" />
                  </div>

                  <div>
                    <div className="text-sm text-gray-500 mb-1">Email</div>
                    <a
                      href="mailto:tanabeyuto.tech@gmail.com"
                      className="text-gray-900 hover:text-amber-600 transition-colors"
                    >
                      tanabeyuto.tech@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-100 to-yellow-100 rounded-xl flex items-center justify-center">
                    <Phone className="w-6 h-6 text-amber-600" />
                  </div>

                  <div>
                    <div className="text-sm text-gray-500 mb-1">Phone</div>
                    <div className="text-gray-900">Available upon request</div>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-100 to-yellow-100 rounded-xl flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-amber-600" />
                  </div>

                  <div>
                    <div className="text-sm text-gray-500 mb-1">Location</div>
                    <div className="text-gray-900">
                      Distributed Team
                      <br />
                      Working Globally
                    </div>
                  </div>
                </div>

              </div>
            </div>

            <div className="bg-gradient-to-br from-amber-400 to-yellow-500 rounded-2xl p-8 text-gray-900">
              <h4 className="mb-4">Why Choose Us?</h4>

              <ul className="space-y-3">
                <li className="flex items-start space-x-2">
                  <span className="text-lg">✓</span>
                  <span>Expert team with proven track record</span>
                </li>

                <li className="flex items-start space-x-2">
                  <span className="text-lg">✓</span>
                  <span>Transparent communication throughout</span>
                </li>

                <li className="flex items-start space-x-2">
                  <span className="text-lg">✓</span>
                  <span>Flexible engagement models</span>
                </li>

                <li className="flex items-start space-x-2">
                  <span className="text-lg">✓</span>
                  <span>Competitive pricing</span>
                </li>

                <li className="flex items-start space-x-2">
                  <span className="text-lg">✓</span>
                  <span>Post-launch support included</span>
                </li>
              </ul>
            </div>

          </div>

          {/* Contact Form */}

          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">

            <h3 className="mb-6 text-gray-900">Send Us a Message</h3>

            {notification && (
              <div className="mb-4 text-center text-sm font-medium text-gray-700">
                {notification}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">

              <div>
                <label className="block text-gray-700 mb-2">
                  Your Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="john@example.com"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">
                  Project Details
                </label>

                <textarea
                  name="message"
                  rows={6}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Tell us about your project..."
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-amber-400 to-yellow-500 text-gray-900 px-8 py-4 rounded-lg hover:shadow-lg transition-all flex items-center justify-center space-x-2"
              >
                <span>{loading ? "Sending..." : "Send Message"}</span>
                <Send className="w-5 h-5" />
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
}