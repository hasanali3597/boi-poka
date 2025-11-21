import React from "react";

const About = () => {
  return (
    <section className="max-w-5xl mx-auto px-6 py-16">
      <div className="bg-white shadow-xl rounded-2xl p-10 flex flex-col md:flex-row items-center gap-10">
        <div className="w-48 h-48 rounded-full overflow-hidden shadow-md">
          <img
            src="https://i.ibb.co.com/VpVsy9xQ/Whats-App-Image-2025-09-14-at-14-00-57-808958cb.jpg"  
            alt="Profile"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex-1">
          <h1 className="text-4xl font-bold text-gray-800 mb-1">HASAN ALI</h1>
          <h3 className="text-xl text-indigo-600 font-semibold mb-4">
            Frontend Web Developer
          </h3>

          <p className="text-gray-600 text-lg leading-relaxed">
            I am a passionate web developer specializing in building beautiful
            and user-friendly interfaces using React and Tailwind CSS. I love
            learning new technologies, solving problems, and creating smooth
            digital experiences for users.
          </p>

          <div className="mt-6">
            <h4 className="text-xl font-semibold text-gray-700 mb-2">Details:</h4>
            <ul className="space-y-1 text-gray-600">
              <li><strong>Age:</strong> 22</li>
              <li><strong>Location:</strong> Dhaka, Bangladesh</li>
              <li><strong>Experience:</strong> 1+ Year</li>
              <li><strong>Skills:</strong> React, Tailwind, JS, UI/UX</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
