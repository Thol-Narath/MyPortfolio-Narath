import instagram from "../assets/instagram.png";
import facebook from "../assets/FB.png";
import telegram from "../assets/telegram.png";
import CV from "../assets/MyCv.pdf";
import hero from "../assets/photo.png";
import { TypeAnimation } from "react-type-animation";

import {
  Download,
  Mail,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const Hero = ({ darkMode }) => {
  const socialIcons = [
    { icon: instagram, alt: "Instagram", link: "#" },
    { icon: facebook, alt: "Facebook", link: "#" },
    { icon: telegram, alt: "Telegram", link: "#" },
  ];

  const darkTheme = {
    textPrimary: "text-white",
    textSecondary: "text-gray-300",
    card: "bg-white/5 border border-white/10",
    socialBg: "bg-white/10 hover:bg-orange-500",
    buttonSecondary:
      "border border-orange-400/60 text-white hover:bg-orange-500",
    blur1: "bg-orange-500/30",
    blur2: "bg-yellow-500/20",
  };

  const lightTheme = {
    
    textPrimary: "text-gray-900",
    textSecondary: "text-gray-600",
    card: "bg-white border border-gray-200",
    socialBg: "bg-white hover:bg-orange-500 shadow-md",
    buttonSecondary:
      "border border-orange-400 text-gray-800 hover:bg-orange-500 hover:text-white",
    blur1: "bg-orange-300/40",
    blur2: "bg-yellow-300/30",
  };

  const theme = darkMode ? darkTheme : lightTheme;

  return (
    <section
      id="home"
      className={`relative overflow-hidden min-h-screen flex items-center ${theme.bg}`}
    >
      {/* Background Blur */}
      <div
        className={`absolute top-20 left-10 w-72 h-72 rounded-full blur-3xl ${theme.blur1}`}
      ></div>

      <div
        className={`absolute bottom-10 right-10 w-72 h-72 rounded-full blur-3xl ${theme.blur2}`}
      ></div>

      <div className="container mx-auto px-6 lg:px-16 py-16 relative z-10">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* LEFT */}
          <div>
            {/* badge */}
            <div
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 backdrop-blur-md ${theme.card}`}
            >
              <Sparkles className="w-4 h-4 text-orange-400" />
              <span className={`${theme.textSecondary} text-sm`}>
                Full Stack Developer
              </span>
            </div>

            {/* title */}
            <h1
                className={`text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight ${theme.textPrimary}`}
              >
                Hi, I'm{" "}

                <span
                  className="
                    bg-gradient-to-r
                    from-orange-400
                    via-yellow-300
                    to-orange-500
                    bg-clip-text
                    text-transparent
                  "
                >
                  <TypeAnimation
                    sequence={[
                      "Narath",
                      2000,
                      "",
                      1000,
                      "Narath",
                      2000,
                    ]}
                    wrapper="span"
                    speed={70}
                    repeat={Infinity}
                    cursor={true}
                  />
                </span>
              </h1>

            {/* subtitle */}
            <p
              className={`mt-6 text-lg leading-relaxed max-w-xl ${theme.textSecondary}`}
            >
              I create modern, responsive, and interactive web experiences
              using React, Laravel, and modern UI/UX design principles.
            </p>

            {/* buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-10">
              <a href={CV} download>
                <button
                  className="group w-full sm:w-auto inline-flex items-center justify-center
                  bg-gradient-to-r from-orange-500 to-amber-400
                  px-7 py-4 rounded-2xl font-semibold text-white
                  hover:scale-105 transition-all duration-300
                  shadow-[0_0_30px_rgba(255,140,0,0.35)]"
                >
                  <Download className="w-5 h-5 mr-2" />
                  Download CV
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition" />
                </button>
              </a>

              <a href="#contact">
                <button
                  className={`w-full sm:w-auto inline-flex items-center justify-center
                  px-7 py-4 rounded-2xl font-semibold backdrop-blur-md
                  transition-all duration-300 hover:scale-105
                  ${theme.buttonSecondary}`}
                >
                  <Mail className="w-5 h-5 mr-2" />
                  Contact Me
                </button>
              </a>
            </div>

            {/* social icons */}
            <div className="flex items-center gap-5 mt-10">
              {socialIcons.map((social, index) => (
                <a
                  key={index}
                  href={social.link}
                  target="_blank"
                  rel="noreferrer"
                  className={`w-12 h-12 rounded-xl flex items-center justify-center
                  transition-all duration-300 hover:scale-110
                  ${theme.socialBg}`}
                >
                  <img
                    src={social.icon}
                    alt={social.alt}
                    className="w-6 h-6 object-contain"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="flex justify-center lg:justify-end"
                data-aos= 'fade-left'
               data-aos-duration="1200"
              data-aos-delay="150"
              data-aos-easing="ease-out-cubic"
          >
            <div className="relative">
              {/* glow */}
              <div className="absolute inset-0 bg-linear-to-r from-orange-500 to-amber-400 rounded-[40px] blur-2xl opacity-30 scale-95"></div>

              {/* image card */}
              <div
                className={`relative p-3 rounded-[40px] backdrop-blur-xl ${theme.card}`}
              >

                <img
                  src={hero}
                  alt="Hero"
                  className="w-[320px] sm:w-105 lg:w-125
                  rounded-[30px] object-cover
                  hover:scale-[1.02] transition duration-500"
                />

              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;