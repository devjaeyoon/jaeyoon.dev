import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ResponsivePostCardData } from "@/lib/posts";

const TIME_INTERVAL = 5000;

interface SlidePostProps {
  name: string;
  posts: ResponsivePostCardData[];
}

function ArrowIcon() {
  return (
    <svg
      width="28px"
      height="23px"
      viewBox="0 0 28 23"
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        d="m11.492 0 2.121 2.121-7.71 7.711H28v2.999H5.903l7.71 7.711-2.121 2.122L.178 11.35l.019-.018-.018-.019z"
        stroke="currentColor"
      />
    </svg>
  );
}

function PlayPauseIcon({ isPlaying }: { isPlaying: boolean }) {
  return (
    <svg
      width="20px"
      height="20px"
      viewBox="0 0 20 20"
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      aria-hidden="true"
    >
      {isPlaying ? (
        <>
          <rect x="4" y="3" width="4" height="14" rx="1" />
          <rect x="12" y="3" width="4" height="14" rx="1" />
        </>
      ) : (
        <path d="M5 3.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 5 3.5z" />
      )}
    </svg>
  );
}

export default function SlidePost({ name, posts }: SlidePostProps) {
  const [postIndex, setPostIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const moveNext = useCallback(() => {
    setPostIndex((prev) => (prev + 1) % posts.length);
  }, [posts.length]);

  const movePrev = useCallback(() => {
    setPostIndex((prev) => (prev - 1 + posts.length) % posts.length);
  }, [posts.length]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIsPlaying(false);
    }
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) {
      return;
    }

    const handlePause = () => setIsHovered(true);
    const handleResume = () => setIsHovered(false);

    el.addEventListener("mouseenter", handlePause);
    el.addEventListener("mouseleave", handleResume);
    el.addEventListener("focusin", handlePause);
    el.addEventListener("focusout", handleResume);

    return () => {
      el.removeEventListener("mouseenter", handlePause);
      el.removeEventListener("mouseleave", handleResume);
      el.removeEventListener("focusin", handlePause);
      el.removeEventListener("focusout", handleResume);
    };
  }, []);

  useEffect(() => {
    if (posts.length <= 1 || !isPlaying || isHovered) {
      return;
    }

    const intervalId = setInterval(moveNext, TIME_INTERVAL);

    return () => clearInterval(intervalId);
  }, [moveNext, posts.length, isPlaying, isHovered]);

  if (posts.length === 0) {
    return null;
  }

  const current = posts[postIndex];

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={sectionRef}
        className="pt-15"
        aria-roledescription="carousel"
        aria-label={`${name} 슬라이더`}
      >
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-[32px] font-extrabold">{name}</h2>
          {posts.length > 1 && (
            <div className="-mr-2 flex flex-col items-end">
              <div className="flex items-center">
                <button type="button" className="p-2" onClick={movePrev} aria-label="이전 게시물">
                  <ArrowIcon />
                </button>
                <button
                  type="button"
                  className="p-2"
                  onClick={() => setIsPlaying((prev) => !prev)}
                  aria-label={isPlaying ? "자동 넘김 멈추기" : "자동 넘김 시작하기"}
                >
                  <PlayPauseIcon isPlaying={isPlaying} />
                </button>
                <button
                  type="button"
                  className="scale-x-[-1] p-2"
                  onClick={moveNext}
                  aria-label="다음 게시물"
                >
                  <ArrowIcon />
                </button>
              </div>
              <p className="px-2 text-sm font-medium tabular-nums sm:hidden">
                {postIndex + 1} / {posts.length}
              </p>
              <div className="hidden sm:flex">
                {posts.map((post, index) => (
                  <button
                    key={post.slug}
                    type="button"
                    className="flex h-6 w-6 items-center justify-center"
                    onClick={() => setPostIndex(index)}
                    aria-label={`${post.title} 보기`}
                    aria-current={index === postIndex ? "true" : undefined}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        index === postIndex ? "bg-current" : "border border-current"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="mt-5 grid">
          <AnimatePresence initial={false}>
            <motion.div
              key={current.slug}
              className="col-start-1 row-start-1"
              initial={{ x: 10, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -10, opacity: 0 }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}
            >
              <a href={`/posts/${current.slug}/`} className="block">
                <div className="aspect-[2/1] w-full overflow-hidden rounded-[20px] bg-gray-300 ring-1 ring-black/10 isolate dark:bg-gray-600 dark:ring-white/10">
                  {current.thumbnail && (
                    <img
                      src={current.thumbnail.src}
                      srcSet={current.thumbnail.srcSet}
                      sizes={current.thumbnail.sizes}
                      width={current.thumbnail.width}
                      height={current.thumbnail.height}
                      alt=""
                      aria-hidden="true"
                      className="h-full w-full object-cover"
                      loading="eager"
                      fetchPriority="high"
                    />
                  )}
                </div>
                <div className="h-[156px] overflow-hidden pt-5 md:h-[184px]">
                  <p className="truncate text-sm font-semibold md:text-base">{current.category}</p>
                  <p className="mt-1 line-clamp-2 text-xl leading-7 font-bold md:text-[28px] md:leading-9">
                    {current.title}
                  </p>
                  <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted md:text-base md:leading-7">
                    {current.description}
                  </p>
                </div>
              </a>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </MotionConfig>
  );
}
