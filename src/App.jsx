import React from "react";

const App = () => {
  return (
    <div className="bg-[#eef4fb] text-slate-800 overflow-x-hidden scroll-smooth">

      {/* ================= NAVBAR ================= */}

      <header className="w-full bg-slate-900 fixed top-0 z-50 shadow-lg">
        <div className="w-[90%] mx-auto flex flex-col md:flex-row justify-between items-center py-4 gap-4">

          <div className="flex items-center gap-3">
            <img
              src="https://cdn-icons-png.flaticon.com/512/2784/2784487.png"
              alt="logo"
              className="w-12 h-12 rounded-full bg-white p-1"
            />

            <h2 className="text-sky-400 text-3xl font-bold">
              KineTex
            </h2>
          </div>

          <nav>
            <ul className="flex flex-wrap justify-center gap-6 text-white">
              <li>
                <a href="#home" className="hover:text-sky-400 duration-300">
                  Home
                </a>
              </li>

              <li>
                <a href="#about" className="hover:text-sky-400 duration-300">
                  About Us
                </a>
              </li>

              <li>
                <a href="#pricing" className="hover:text-sky-400 duration-300">
                  Pricing
                </a>
              </li>

              <li>
                <a href="#contact" className="hover:text-sky-400 duration-300">
                  Contact
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      {/* ================= HOME ================= */}

      <section
        id="home"
        className="min-h-screen px-[10%] py-32 flex flex-col justify-center items-center text-center relative"
      >
        <div className="max-w-4xl z-10">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-slate-900">
            Smart Industrial Sensor Monitoring
          </h1>

          <p className="text-lg leading-8 text-slate-600">
            KineTex provides intelligent real-time monitoring solutions for
            industrial sensors and machinery. Our platform tracks sensor data,
            predicts failures before they occur, and instantly alerts industries
            to improve safety, efficiency, and productivity.
          </p>
        </div>

        {/* Slider */}

        <div className="w-full overflow-hidden mt-16">
          <div className="flex gap-5 animate-scroll w-max">

            {[
              "https://images.unsplash.com/photo-1581092921461-eab62e97a780?q=80&w=1200",
              "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200",
              "https://images.unsplash.com/photo-1563770660941-10a63607692e?q=80&w=1200",
              "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1200",
              "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1200",
              "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200",
            ].map((img, index) => (
              <img
                key={index}
                src={img}
                alt="sensor"
                className="w-[250px] h-[150px] object-cover rounded-2xl shadow-lg"
              />
            ))}

          </div>
        </div>
      </section>

      {/* ================= ABOUT ================= */}

      <section
        id="about"
        className="min-h-screen px-[10%] py-32"
      >
        <h2 className="text-5xl font-bold mb-10 text-slate-900">
          About KineTex
        </h2>

        <div className="bg-white rounded-3xl p-10 shadow-lg">

          <p className="text-lg leading-8 text-slate-600">
            Founded in 2021, KineTex started with a vision to make industrial
            monitoring smarter, safer, and more efficient.

            <br /><br />

            Over the years, KineTex has helped multiple industries reduce
            unexpected machine failures and improve operational efficiency using
            intelligent sensor-based monitoring systems.

            <br /><br />

            Our platform continuously tracks industrial sensors including
            temperature, pressure, humidity, vibration, and gas sensors.

            <br /><br />

            Today, KineTex works with manufacturing plants, warehouses, energy
            sectors, and automation industries to provide secure and scalable
            monitoring solutions.
          </p>

          <div className="grid md:grid-cols-2 gap-8 mt-10">

            <img
              src="https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?q=80&w=1200"
              alt=""
              className="w-full h-[250px] object-cover rounded-2xl shadow-md"
            />

            <img
              src="https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?q=80&w=1200"
              alt=""
              className="w-full h-[250px] object-cover rounded-2xl shadow-md"
            />

            {/* Graph */}

            <div className="bg-slate-50 rounded-2xl p-6 shadow-md text-center">
              <h3 className="text-2xl font-semibold">
                Industry Growth
              </h3>

              <div className="flex items-end justify-center gap-5 h-[220px] mt-6">

                <div className="w-14 h-[100px] bg-linear-to-t from-sky-400 to-blue-600 rounded-t-xl"></div>

                <div className="w-14 h-[150px] bg-gradient-to-t from-sky-400 to-blue-600 rounded-t-xl"></div>

                <div className="w-14 h-[200px] bg-gradient-to-t from-sky-400 to-blue-600 rounded-t-xl"></div>

              </div>

              <p className="mt-6 text-slate-600">
                Increased industrial efficiency by 80% across partnered industries.
              </p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-6 shadow-md">
              <h3 className="text-2xl font-semibold text-center mb-4">
                Monitoring Accuracy
              </h3>

              <img
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200"
                alt=""
                className="w-full h-[220px] object-cover rounded-xl"
              />
            </div>

          </div>
        </div>
      </section>

      {/* ================= PRICING ================= */}

      <section
        id="pricing"
        className="min-h-screen px-[10%] py-32"
      >
        <h2 className="text-5xl font-bold mb-10">
          Subscription Packages
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {[
            {
              title: "Basic",
              price: "₹999",
              features: [
                "Live Sensor Monitoring",
                "Email Notifications",
                "5 Connected Sensors",
                "Basic Dashboard Access",
              ],
            },

            {
              title: "Professional",
              price: "₹2499",
              features: [
                "Real-Time Alerts",
                "25 Connected Sensors",
                "Cloud Analytics",
                "Priority Support",
              ],
            },

            {
              title: "Enterprise",
              price: "₹4999",
              features: [
                "Unlimited Sensors",
                "AI Predictive Monitoring",
                "24/7 Monitoring Support",
                "Advanced Reports",
              ],
            },

            {
              title: "Custom Industry",
              price: "Custom",
              features: [
                "Custom Sensor Integration",
                "Dedicated Dashboard",
                "On-Site Support",
                "Enterprise Security",
              ],
            },
          ].map((plan, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-3xl shadow-lg text-center hover:-translate-y-2 duration-300"
            >
              <h3 className="text-3xl text-blue-600 font-bold mb-4">
                {plan.title}
              </h3>

              <div className="text-5xl font-bold mb-6">
                {plan.price}
              </div>

              <ul className="space-y-3 mb-6 text-slate-600">
                {plan.features.map((feature, i) => (
                  <li key={i}>{feature}</li>
                ))}
              </ul>

              <button className="bg-blue-600 hover:bg-blue-700 duration-300 text-white px-6 py-3 rounded-lg">
                Choose Plan
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* ================= CONTACT ================= */}

      <section
        id="contact"
        className="min-h-screen px-[10%] py-32"
      >
        <h2 className="text-5xl font-bold mb-10">
          Contact & Feedback
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          {/* Contact */}

          <div className="bg-white p-8 rounded-3xl shadow-lg">
            <h3 className="text-3xl font-semibold mb-6">
              Contact Information
            </h3>

            <div className="space-y-4 text-slate-600 text-lg">
              <p><strong>Email:</strong> support@kinetex.com</p>

              <p><strong>Phone:</strong> +91 98765 43210</p>

              <p><strong>Location:</strong> Nagpur, Maharashtra, India</p>

              <p>
                Contact our team for industrial sensor integration,
                subscription support, and monitoring solutions.
              </p>
            </div>
          </div>

          {/* Feedback */}

          <div className="bg-white p-8 rounded-3xl shadow-lg">
            <h3 className="text-3xl font-semibold mb-6">
              Send Feedback
            </h3>

            <form className="flex flex-col gap-4">

              <input
                type="text"
                placeholder="Enter your name"
                className="border border-gray-300 rounded-lg p-3"
              />

              <input
                type="email"
                placeholder="Enter your email"
                className="border border-gray-300 rounded-lg p-3"
              />

              <textarea
                rows="5"
                placeholder="Write your feedback"
                className="border border-gray-300 rounded-lg p-3"
              ></textarea>

              <button className="bg-blue-600 hover:bg-blue-700 duration-300 text-white p-3 rounded-lg">
                Submit Feedback
              </button>

            </form>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}

      <footer className="bg-slate-900 text-white text-center py-6">
        <p>
          © 2026 KineTex | Smart Sensor Monitoring & Industrial Safety Solutions
        </p>
      </footer>

      {/* Animation */}

      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }

          100% {
            transform: translateX(-50%);
          }
        }

        .animate-scroll {
          animation: scroll 20s linear infinite;
        }
      `}</style>

    </div>
  );
};

export default App;