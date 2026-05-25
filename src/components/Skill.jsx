import React from "../assets/react.png";
import Laravel from "../assets/laravel.png";
import html_css_js from "../assets/Html, Css, Php.png";
import bs from "../assets/Bootstrap 5.png";

const Skill = ({ darkMode }) => {

  const skills = [
    {
      name: "Laravel",
      icon: Laravel,
      level: 70,
      color: "from-red-500 to-orange-400",
    },
    {
      name: "React",
      icon: React,
      level: 80,
      color: "from-cyan-500 to-blue-500",
    },
    {
      name: "HTML, CSS, JS",
      icon: html_css_js,
      level: 75,
      color: "from-orange-500 to-yellow-400",
    },
    {
      name: "Bootstrap 5",
      icon: bs,
      level: 60,
      color: "from-purple-600 to-indigo-500",
    },
  ];

  return (
    <section
      id="skill"
      className="py-24 relative overflow-hidden"
    >

      {/* Background Blur Effects */}
      <div className="absolute inset-0 -z-10">

        <div className="absolute top-0 left-0 w-72 h-72 bg-orange-500/20 rounded-full blur-3xl"></div>

        <div className="absolute bottom-0 right-0 w-72 h-72 bg-yellow-500/20 rounded-full blur-3xl"></div>

      </div>

      <div className="container px-5 mx-auto">

        {/* Header */}
        <div
          className="text-center mb-20"
          data-aos="fade-up"
        >

          <h1
            className="text-4xl md:text-5xl font-extrabold mb-6"
            style={{
              color: darkMode ? "white" : "#111827",
            }}
          >
            My{" "}
            <span
              style={{
                background:
                  "linear-gradient(to right, #f97316, #facc15)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              Skills
            </span>
          </h1>

          <p
            className="text-lg max-w-2xl mx-auto leading-relaxed"
            style={{
              color: darkMode ? "#d1d5db" : "#4b5563",
            }}
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Passionate about building modern web applications with
            clean UI, smooth animations, and responsive user
            experiences using the latest technologies.
          </p>

        </div>

        {/* Skills Grid */}
        <div
          className="flex flex-wrap -m-4"
          data-aos="fade-up"
          data-aos-delay="300"
        >

          {skills.map((skill, index) => (

            <div
              key={index}
              className="p-4 lg:w-1/4 md:w-1/2 w-full"
            >

              <div
                className="group relative overflow-hidden rounded-3xl p-[1px]
                bg-gradient-to-br from-orange-500/40 via-transparent to-yellow-500/40
                hover:scale-105 transition-all duration-500"
              >

                {/* Card */}
                <div
                  className="relative h-full rounded-3xl p-6 backdrop-blur-xl border
                  shadow-xl hover:shadow-orange-500/20 transition-all duration-500"
                  style={{
                    background: darkMode
                      ? "rgba(15,23,42,0.85)"
                      : "rgba(255,255,255,0.85)",
                    borderColor: darkMode
                      ? "#334155"
                      : "#e5e7eb",
                  }}
                >

                  {/* Hover Glow */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100
                    transition duration-700"
                  >
                    <div
                      className="absolute -inset-[100px]
                      bg-orange-500/10 blur-3xl"
                    ></div>
                  </div>

                  {/* Top */}
                  <div
                    className="relative z-10 flex items-center justify-between mb-8"
                  >

                    {/* Icon */}
                    <div
                      className="w-20 h-20 rounded-2xl p-4
                      bg-gradient-to-br from-orange-500/20 to-yellow-500/20
                      border border-orange-400/20
                      flex items-center justify-center
                      group-hover:rotate-6 group-hover:scale-110
                      transition-all duration-500"
                    >

                      <img
                        src={skill.icon}
                        alt={skill.name}
                        className="w-12 h-12 object-contain"
                      />

                    </div>

                    {/* Percentage */}
                    <span
                      className="text-sm font-bold px-4 py-2 rounded-full
                      bg-orange-500/10 text-orange-400
                      border border-orange-500/20"
                    >
                      {skill.level}%
                    </span>

                  </div>

                  {/* Skill Name */}
                  <h3
                    className="relative z-10 text-2xl font-bold mb-6 tracking-wide"
                    style={{
                      color: darkMode
                        ? "white"
                        : "#111827",
                    }}
                  >
                    {skill.name}
                  </h3>

                  {/* Progress Bar */}
                  <div className="relative z-10">

                    <div
                      className="w-full h-3 rounded-full overflow-hidden"
                      style={{
                        backgroundColor: darkMode
                          ? "#1e293b"
                          : "#e5e7eb",
                      }}
                    >

                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${skill.color}
                        relative overflow-hidden transition-all duration-1000`}
                        style={{
                          width: `${skill.level}%`,
                        }}
                      >

                        <div
                          className="absolute inset-0 bg-white/20 animate-pulse"
                        ></div>

                      </div>

                    </div>

                  </div>

                  {/* Bottom Line */}
                  <div className="relative z-10 mt-8">

                    <div
                      className="h-[2px] w-12 group-hover:w-full
                      transition-all duration-500 rounded-full"
                      style={{
                        background:
                          "linear-gradient(to right, #f97316, #facc15)",
                      }}
                    ></div>

                  </div>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
};

export default Skill;