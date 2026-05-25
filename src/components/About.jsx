import img from "../assets/3Dimage.png";

const stats = [
  { value: "5+", label: "Education" },
  { value: "0+", label: "Years Experience" },
  { value: "10+", label: "Projects Completed" },
];

const About = ({ darkMode }) => {
  return (
    <section
      id="about"
      className="min-h-screen overflow-hidden flex items-center justify-center px-4 sm:px-6 py-20"
    >
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <figure
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-easing="ease-out-cubic"
          className="relative order-2 lg:order-1 flex justify-center"
        >
          <div className="relative w-[280px] h-[280px] sm:w-[380px] sm:h-[380px] lg:w-[440px] lg:h-[440px] animate-float">
            <div className="absolute inset-0 rounded-[3rem] bg-orange-400/20 blur-3xl transition-all duration-700 ease-out" />

            <div
              className="absolute inset-6 rounded-[2rem] bg-gradient-to-br from-orange-400 via-amber-400 to-yellow-500 rotate-6 shadow-2xl shadow-orange-500/25 transition-all duration-700 ease-out"
              data-aos="zoom-in"
              data-aos-duration="1100"
              data-aos-delay="200"
              data-aos-easing="ease-out-cubic"
            />

            <div className="absolute inset-0 rounded-[2rem] border border-orange-300/30 bg-white/10 backdrop-blur-md transition-all duration-700 ease-out" />

            <img
              src={img}
              alt="About"
              className="absolute inset-0 w-full h-full object-contain z-10 drop-shadow-2xl ease-out hover:scale-[1.025]  transition duration-2000"
              data-aos="fade-up"
              data-aos-duration="1200"
              data-aos-delay="150"
              data-aos-easing="ease-out-cubic"
            />
          </div>
        </figure>

        <article
          data-aos="fade-left"
          data-aos-duration="1000"
          data-aos-delay="150"
          data-aos-easing="ease-out-cubic"
          className="order-1 lg:order-2 text-center lg:text-left"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-orange-400">
            Get to know me
          </p>

          <h1
            className="mb-6 text-4xl sm:text-5xl xl:text-6xl font-bold leading-tight text-transparent bg-gradient-to-r from-orange-400 to-amber-500 bg-clip-text"
            data-aos="fade-up"
            data-aos-duration="900"
            data-aos-delay="250"
            data-aos-easing="ease-out-cubic"
          >
            About Me
          </h1>

          <p
            className={`mb-8 text-base sm:text-lg leading-8 transition-colors duration-500 ${
              darkMode ? "text-gray-300" : "text-gray-700"
            }`}
            data-aos="fade-up"
            data-aos-duration="900"
            data-aos-delay="350"
            data-aos-easing="ease-out-cubic"
          >
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque,
            sapiente accusantium ipsum modi exercitationem vel sed repellendus
            ab maxime commodi! Laborum numquam debitis ipsum nulla est non odit
            sed odio!
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            {stats.map((item, index) => (
              <div
                key={item.label}
                data-aos="fade-up"
                data-aos-duration="900"
                data-aos-delay={450 + index * 120}
                data-aos-easing="ease-out-cubic"
                className={`rounded-2xl border p-5 text-center transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-xl ${
                  darkMode
                    ? "border-white/10 bg-white/5 hover:bg-white/10"
                    : "border-orange-100 bg-orange-50/70 hover:bg-orange-50"
                }`}
              >
                <div className="text-3xl sm:text-4xl font-bold text-orange-400">
                  {item.value}
                </div>
                <div
                  className={`mt-2 text-sm font-semibold transition-colors duration-500 ${
                    darkMode ? "text-gray-300" : "text-gray-700"
                  }`}
                >
                  {item.label}
                </div>
              </div>
            ))}
          </div>

          <button
            className={`inline-flex w-full sm:w-auto items-center justify-center rounded-full border-2 border-orange-400 px-8 py-4 text-base sm:text-lg font-semibold transition-all duration-500 ease-out hover:scale-[1.015] hover:bg-orange-400 hover:text-white hover:shadow-[0_0_35px_rgba(251,146,60,0.4)] ${
              darkMode ? "text-gray-100" : "text-gray-700"
            }`}
            data-aos="fade-up"
            data-aos-duration="900"
            data-aos-delay="800"
            data-aos-easing="ease-out-cubic"
          >
            Read More
          </button>
        </article>
      </div>
    </section>
  );
};

export default About;