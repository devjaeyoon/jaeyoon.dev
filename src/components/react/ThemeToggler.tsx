import { motion } from "framer-motion";
import { Fragment, useEffect, useState } from "react";

const FRAMER_TRANSITION = {
  type: "spring",
  stiffness: 200,
  damping: 10,
};

function MoonIcon() {
  const variants = {
    initial: { scale: 0.6, rotate: 90 },
    animate: { scale: 1, rotate: 0, ...FRAMER_TRANSITION },
    whileTap: { scale: 0.95, rotate: 15 },
  };

  return (
    <motion.svg
      xmlns="http://www.w3.org/2000/svg"
      width="20px"
      height="20px"
      viewBox="0 0 50 50"
      key="moon"
    >
      <motion.path
        d="M 43.81 29.354 C 43.688 28.958 43.413 28.626 43.046 28.432 C 42.679 28.238 42.251 28.198 41.854 28.321 C 36.161 29.886 30.067 28.272 25.894 24.096 C 21.722 19.92 20.113 13.824 21.683 8.133 C 21.848 7.582 21.697 6.985 21.29 6.578 C 20.884 6.172 20.287 6.022 19.736 6.187 C 10.659 8.728 4.691 17.389 5.55 26.776 C 6.408 36.163 13.847 43.598 23.235 44.451 C 32.622 45.304 41.28 39.332 43.816 30.253 C 43.902 29.96 43.9 29.647 43.81 29.354 Z"
        fill="currentColor"
        initial="initial"
        animate="animate"
        whileTap="whileTap"
        variants={variants}
      />
    </motion.svg>
  );
}

function SunIcon() {
  const raysVariants = {
    initial: { rotate: 45 },
    animate: { rotate: 0, ...FRAMER_TRANSITION },
  };

  const coreVariants = {
    initial: { scale: 1.5 },
    animate: { scale: 1, ...FRAMER_TRANSITION },
  };

  const whileTap = { scale: 0.95, rotate: 15 };

  return (
    <motion.svg
      key="sun"
      width="20px"
      height="20px"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      whileTap={whileTap}
      style={{ originX: "50%", originY: "50%" }}
    >
      <motion.circle
        cx="11.9998"
        cy="11.9998"
        r="5.75375"
        fill="currentColor"
        initial="initial"
        animate="animate"
        variants={coreVariants}
      />
      <motion.g initial="initial" animate="animate" variants={raysVariants}>
        <circle
          cx="3.08982"
          cy="6.85502"
          r="1.71143"
          transform="rotate(-60 3.08982 6.85502)"
          fill="currentColor"
        />
        <circle
          cx="3.0903"
          cy="17.1436"
          r="1.71143"
          transform="rotate(-120 3.0903 17.1436)"
          fill="currentColor"
        />
        <circle cx="12" cy="22.2881" r="1.71143" fill="currentColor" />
        <circle
          cx="20.9101"
          cy="17.1436"
          r="1.71143"
          transform="rotate(-60 20.9101 17.1436)"
          fill="currentColor"
        />
        <circle
          cx="20.9101"
          cy="6.8555"
          r="1.71143"
          transform="rotate(-120 20.9101 6.8555)"
          fill="currentColor"
        />
        <circle cx="12" cy="1.71143" r="1.71143" fill="currentColor" />
      </motion.g>
    </motion.svg>
  );
}

// BaseLayout.astro 인라인 스크립트의 STORAGE_KEY와 같아야 한다.
const THEME_STORAGE_KEY = "theme-preference";

export default function ThemeToggler() {
  const [isDark, setIsDark] = useState(false);
  const [toggleCount, setToggleCount] = useState(0);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));

    const onThemeChange = (event: Event) => {
      setIsDark((event as CustomEvent<boolean>).detail);
    };

    window.addEventListener("theme-change", onThemeChange);

    return () => window.removeEventListener("theme-change", onThemeChange);
  }, []);

  function toggleTheme() {
    const nextDark = !document.documentElement.classList.contains("dark");

    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextDark ? "dark" : "light");
    } catch {
      // 저장할 수 없어도 지금 페이지의 테마는 바꾼다.
    }

    setToggleCount((count) => count + 1);
    // 클래스와 theme-color는 BaseLayout 인라인 스크립트가 이 이벤트를 받아 적용한다.
    window.dispatchEvent(new CustomEvent("theme-change", { detail: nextDark }));
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="flex items-center rounded-md px-3 py-1 text-sm"
      aria-label={isDark ? "라이트 모드로 전환" : "다크 모드로 전환"}
    >
      {/* 하이드레이션 전에도 맞는 아이콘이 보이게 CSS로 고르고, 누를 때마다 key를 바꿔 애니메이션을 다시 재생한다. */}
      <Fragment key={toggleCount}>
        <span className="block dark:hidden">
          <MoonIcon />
        </span>
        <span className="hidden dark:block">
          <SunIcon />
        </span>
      </Fragment>
    </button>
  );
}
