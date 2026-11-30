import { FaBehance, FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { FaLocationArrow } from "react-icons/fa6";
import { Spotlight } from "./ui/Spotlight";
import { TextGenerateEffect } from "./ui/TextGenerateEffect";
import MagicButton from "./ui/MagicButton";



const socials = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/rana-ahmed-30706b234/",
    icon: <FaLinkedinIn />,
  },
  {
    name: "GitHub",
    href: "https://github.com/rana-ahmed29",
    icon: <FaGithub />,
  },
  {
    name: "Behance",
    href: "https://www.behance.net/rana_ahmed303",
    icon: <FaBehance />,
  },
];

const Hero = () => {
  return (
    <div className="relative w-full overflow-hidden pb-10 pt-24 md:pb-20">
      {/* Grid Background (bottom layer) */}
      <div className="absolute inset-0 z-0 h-full w-full bg-black-100">
        {/* Grid Lines */}
        <div className="absolute inset-0 bg-grid-faint" />

        {/* Radial Fade */}
        <div className="pointer-events-none absolute inset-0 bg-black-100 mask-[radial-gradient(ellipse_at_center,transparent_20%,black)]" />
      </div>
      {/* Spotlights */}
      <div>
        <Spotlight
          className="-top-40 -left-10 md:-left-32 md:-top-20 h-screen"
          fill="white"
        />
        <Spotlight
          className="top-10 left-full h-[80vh] w-[50vw]"
          fill="purple"
        />
        <Spotlight className="top-28 left-80 h-[80vh] w-[50vw]" fill="blue" />
      </div>

      {/* Content */}
      <div className="relative z-10 my-10 flex justify-center px-5 sm:px-10 md:my-20">
        <div className="flex max-w-[89vw] flex-col items-center text-center md:max-w-2xl lg:max-w-3xl">
          <p className="max-w-80 text-center text-xs uppercase tracking-widest text-blue-100">
            Dynamic Web Magic with Next.js
          </p>

          <TextGenerateEffect
            words="Hello, I'm Rana Ahmed"
            className="text-[40px] md:text-5xl lg:text-6xl"
          />

          <h2 className="mt-2 text-xl font-bold text-purple md:text-2xl">
            Front-End Developer
          </h2>

          <p className="mt-6 text-sm leading-relaxed text-white-200 md:text-lg">
            I build fast, responsive web applications with React, Next.js, and
            TypeScript. I also design WordPress, WooCommerce, and Shopify
            websites that are easy for clients to manage. I care about clean
            code, smooth animations, and a great user experience.
          </p>

          {/* Social icons */}
          <div className="mt-8 flex items-center gap-4">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-black-200 text-lg text-white transition hover:scale-110 hover:text-purple"
              >
                {social.icon}
              </a>
            ))}
          </div>

          {/* CV button */}
          <a
            href="/Rana_Ahmed.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8"
          >
            <MagicButton
              title="Show CV"
              icon={<FaLocationArrow />}
              position="right"
            />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;
