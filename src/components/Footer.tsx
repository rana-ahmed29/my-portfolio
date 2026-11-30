/* eslint-disable @next/next/no-img-element */
import { FaLocationArrow } from "react-icons/fa6";
import { FaGithub, FaLinkedinIn, FaBehance } from "react-icons/fa6";

import { socialMedia } from "@/data";
import MagicButton from "../components/ui/MagicButton";
import Year from "./Year";

const socialIcons: Record<number, React.ReactNode> = {
  1: <FaGithub size={18} />,
  2: <FaLinkedinIn size={18} />,
  3: <FaBehance size={18} />,
};

const Footer = () => {
  return (
    <footer
      className="relative w-full overflow-hidden pt-10 pb-10 md:pt-20"
      id="contact"
    >
      {/* background grid */}
      <div className="absolute left-0 -bottom-72 min-h-96 w-full">
        <img
          src="/footer-grid.svg"
          alt="grid"
          className="h-full w-full opacity-50"
        />
      </div>

      <div className="relative z-10 flex flex-col items-center">
        <h1 className="heading lg:max-w-[45vw]">
          Ready to take <span className="text-purple">your</span> digital
          presence to the next level?
        </h1>
        <p className="my-5 text-center text-white-200 md:mt-10">
          Reach out to me today and let&apos;s discuss how I can help you
          achieve your goals.
        </p>
        <a href="mailto:runnah.elseihy@gmail.com">
          <MagicButton
            title="Let's get in touch"
            icon={<FaLocationArrow />}
            position="right"
          />
        </a>
      </div>

      <div className="relative z-10 mt-16 flex flex-col items-center justify-between gap-6 px-5 pb-16 md:flex-row md:gap-0 md:px-10 md:pb-0">
        <p className="text-center text-sm font-light md:text-left md:text-base md:font-normal">
          Copyright © <Year /> Rana Ahmed
        </p>

        <div className="flex items-center gap-4 md:gap-3">
          {socialMedia.map((info) => (
            <a
              key={info.id}
              href={info.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-black-300 bg-black-200/75 text-white saturate-[1.8] backdrop-blur-lg transition hover:border-purple hover:text-purple"
            >
              {socialIcons[info.id]}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
