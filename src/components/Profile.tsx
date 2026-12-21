"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, LayoutGroup, motion, useMotionValue, useSpring, useMotionTemplate } from "framer-motion";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { IoCheckmark, IoMail } from "react-icons/io5";
import { IoMdMoon } from "react-icons/io";
import { MdKeyboardCommandKey, MdLocationOn } from "react-icons/md";
import { SiLeetcode } from "react-icons/si";
import { HiOutlineDownload } from "react-icons/hi";

const EMAIL = "chattkush34@gmail.com";
const PROFILE_IMAGE = process.env.NEXT_PUBLIC_PROFILE || "/Profile.jpeg";
const NAVBAR_TOP = 16;
const profileLayoutTransition = { layout: { duration: 0.25, ease: [0.77, 0, 0.175, 1] as const } };

const CopyEmailButton = () => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {}
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      animate={copied ? { scale: [1, 1.25, 1] } : {}}
      onClick={copy}
      className="flex items-center justify-center w-9 h-9 rounded-full border border-border text-foreground hover:shadow-md transition-colors"
      title={copied ? "Copied!" : "Copy email"}
      aria-label={copied ? "Email address copied" : "Copy email address"}
    >
      {copied ? <IoCheckmark /> : <IoMail />}
    </motion.button>
  );
};

const Profile = ({ toggleTheme, toggleModel }: { toggleTheme: () => void, toggleModel: () => void }) => {
  const [isSticky, setIsSticky] = useState(false);
  const [portalRoot, setPortalRoot] = useState<HTMLElement | null>(null);
  const [reduceMotion, setReduceMotion] = useState(false);
  const portraitAnchor = useRef<HTMLDivElement>(null);
  // 3D tilt on the profile photo
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(tiltX, { stiffness: 260, damping: 20 });
  const rotateY = useSpring(tiltY, { stiffness: 260, damping: 20 });
  const tiltTransform = useMotionTemplate`perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  const handleTilt = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    tiltX.set(-((e.clientY - r.top) / r.height - 0.5) * 24);
    tiltY.set(((e.clientX - r.left) / r.width - 0.5) * 24);
  };
  const resetTilt = () => {
    tiltX.set(0);
    tiltY.set(0);
  };
  const socialLinks = [
    { icon: <FaGithub />, link: "https://github.com/kush34", label: "GitHub" },
    { icon: <SiLeetcode />, link: "https://leetcode.com/kush_34", label: "Leetcode Profile" },
    { icon: <FaLinkedin />, link: "https://www.linkedin.com/in/chatt-kush-a85490201/", label: "LinkedIn" },
    { icon: <FaTwitter />, link: "https://x.com/KushChatt", label: "Twitter" },
    { icon: <IoMail />, link: "mailto:chattkush34@gmail.com", label: "Email" },
  ];
  const actions = [
    { icon: <MdKeyboardCommandKey />, link: "", label: "Theme", onclick: toggleModel },
    { icon: <IoMdMoon />, link: "", label: "Theme", onclick: toggleTheme }
  ]
  useEffect(() => {
    setPortalRoot(document.body);
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () => setReduceMotion(motionPreference.matches);
    const handleScroll = () => {
      const portrait = portraitAnchor.current;
      if (portrait) setIsSticky(portrait.getBoundingClientRect().top <= NAVBAR_TOP);
    };
    updateMotionPreference();
    handleScroll();
    motionPreference.addEventListener("change", updateMotionPreference);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      motionPreference.removeEventListener("change", updateMotionPreference);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <LayoutGroup id="profile">
      <motion.section
        initial={reduceMotion ? false : { opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative flex flex-col md:flex-row items-center md:items-start gap-16 px-4 sm:px-6 md:px-0 py-10 w-full rounded-3xl min-h-[300px]"
      >
        <div className="flex flex-col items-center justify-center md:items-start gap-4 flex-shrink-0">
          <div ref={portraitAnchor} className="relative w-54 h-54 sm:w-28 sm:h-28">
            <motion.div
              layoutId={reduceMotion ? undefined : "portrait"}
              transition={profileLayoutTransition}
              className="size-full"
              style={{ borderRadius: 4 }}
            >
              {/* 3D tilt photo with shine + penguin easter egg */}
              <motion.div
                onMouseMove={handleTilt}
                onMouseLeave={resetTilt}
                initial="rest"
                whileHover="hover"
                style={{ transform: tiltTransform }}
                className="relative w-full h-full"
              >
                {/* Penguin */}
                <motion.img
                  src="./penguin.png"
                  variants={{
                    rest: { rotate: 20, y: 0, scale: 1 },
                    hover: { rotate: 4, y: -16, scale: 1.45 },
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                  className="absolute w-8 h-8 z-10 -bottom-3 right-0"
                  alt="penguin"
                />

                {/* Profile */}
                <Image
                  src={PROFILE_IMAGE}
                  alt="Chatt Kush"
                  width={216}
                  height={216}
                  unoptimized
                  className="w-full h-full rounded object-cover shadow-lg"
                />

                {/* shine sweep */}
                <motion.div
                  variants={{ rest: { opacity: 0 }, hover: { opacity: 0.35 } }}
                  transition={{ duration: 0.4 }}
                  className="pointer-events-none absolute inset-0 rounded bg-gradient-to-tr from-transparent via-white to-transparent mix-blend-overlay"
                />
              </motion.div>
            </motion.div>
          </div>
          <div className="text-center md:text-left flex flex-col items-center">
            <motion.h2
              layoutId={reduceMotion ? undefined : "name"}
              transition={profileLayoutTransition}
              className="text-2xl font-bold"
            >
              Chatt Kush
            </motion.h2>
            <p className="flex items-center justify-center md:justify-start gap-1 mt-1">
              <MdLocationOn /> Mumbai, India
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4 sm:gap-5 max-w-full xl:max-w-2xl md:pr-24">
          <div>
            <p className="leading-relaxed">
              I&apos;m <strong className="text-lg">Chatt Kush</strong>, a software engineer from Mumbai, India. Currently pursuing B.Tech CSE from
              Renaissance University. I love technology, nerdy stuff, and cricket. Always curious, I enjoy
              coding, learning, and building new things.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="flex gap-2">
              {socialLinks.map((s, i) => (
                <motion.a
                  key={i}
                  href={s.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-9 h-9 rounded-full border border-border hover:shadow-md transition-colors"
                  whileHover={{ scale: 1.1 }}
                  title={s.label}
                >
                  {s.icon}
                </motion.a>
              )).filter((_, i) => socialLinks[i].label !== "Email")}
              <CopyEmailButton />
            </div>
            <motion.a
              href={`${process.env.NEXT_PUBLIC_RESUME_LINK}`}
              target="_blank"
              rel="noopener noreferrer"
              className="tech flex items-center justify-center gap-2 duration-100 ease-in rounded-xl h-8 px-4 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              <HiOutlineDownload className="text-lg shrink-0" />
              <span>Resume</span>
            </motion.a>
          </div>
        </div>
        <div className="hidden md:flex flex-col items-start gap-4 absolute right-6 top-1/8">
          {actions.map((s, i) => (
            <span
              key={i}
              className="flex items-center justify-center w-10 h-10 rounded-full shadow-md hover:shadow-[0_0_15px_rgba(255,255,255,0.2)] transition-all"
              onClick={s.onclick}
            >
              {s.icon}
            </span>
          ))}
        </div>
      </motion.section>
      {portalRoot && createPortal(
        <motion.div layoutRoot className="pointer-events-none fixed inset-x-(--body-padding) top-4 z-50 px-4 sm:px-6">
          <AnimatePresence initial={false}>
            {isSticky && (
              <motion.nav
                key="profile-links"
                aria-label="Profile links"
                className="pointer-events-auto relative isolate mx-auto flex w-full max-w-5xl items-center justify-between gap-1 border border-transparent p-1.5 pl-2.5 sm:gap-4 sm:px-4"
              >
                <motion.div
                  aria-hidden="true"
                  initial={reduceMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduceMotion ? 0 : 0.2, ease: [0.23, 1, 0.32, 1] }}
                  className="pointer-events-none absolute -inset-px -z-10 rounded-2xl border border-border bg-background/90 shadow-lg shadow-foreground/5 backdrop-blur-xl"
                />
                <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                  <motion.div
                    layoutId={reduceMotion ? undefined : "portrait"}
                    transition={profileLayoutTransition}
                    className="size-7 shrink-0 overflow-hidden sm:size-9"
                    style={{ borderRadius: 999 }}
                  >
                    <Image
                      src={PROFILE_IMAGE}
                      alt=""
                      width={36}
                      height={36}
                      unoptimized
                      className="size-full object-cover"
                    />
                  </motion.div>
                  <motion.span
                    layoutId={reduceMotion ? undefined : "name"}
                    transition={profileLayoutTransition}
                    className="truncate text-sm font-semibold"
                  >
                    <span className="hidden sm:inline">Chatt </span>Kush
                  </motion.span>
                </div>
                <motion.div
                  initial={reduceMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduceMotion ? 0 : 0.2, ease: [0.23, 1, 0.32, 1] }}
                  className="flex shrink-0 items-center sm:gap-1"
                >
                  {socialLinks.map(({ icon, link, label }) => (
                    <a
                      key={label}
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:size-11"
                    >
                      {icon}
                    </a>
                  ))}
                </motion.div>
              </motion.nav>
            )}
          </AnimatePresence>
        </motion.div>,
        portalRoot
      )}
    </LayoutGroup>
  );
};

export default Profile;
