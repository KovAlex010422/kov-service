"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import Image from "next/image";
import Link from "next/link";

import { ChevronLeft, ChevronRight } from "lucide-react";

import { projects } from "@/src/data/projects";

function shuffleArray(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function HeroProjectSlider() {
  const baseProjects = useMemo(() => {
    const greenCategories = [
      "Ландшафтні роботи",
      "Догляд за газоном",
      "Стрижка та формування рослин",
    ];

    return [
      ...projects.filter((project) => greenCategories.includes(project.category)),
      ...projects.filter((project) => !greenCategories.includes(project.category)),
    ];
  }, []);

  const [slides, setSlides] = useState(baseProjects);
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const transitionTimeoutRef = useRef(null);

  useEffect(() => {
    if (!baseProjects.length) return;
    setSlides(shuffleArray(baseProjects));
    setCurrent(0);
  }, [baseProjects]);

  const clearTransitionTimeout = () => {
    if (transitionTimeoutRef.current) {
      clearTimeout(transitionTimeoutRef.current);
      transitionTimeoutRef.current = null;
    }
  };

  const changeSlide = useCallback(
    (getNextIndex) => {
      if (!slides.length) return;

      clearTransitionTimeout();
      setIsVisible(false);

      transitionTimeoutRef.current = setTimeout(() => {
        setCurrent((prev) => getNextIndex(prev));
        setIsVisible(true);
      }, 250);
    },
    [slides.length]
  );

  const nextSlide = useCallback(() => {
    changeSlide((prev) => (prev + 1) % slides.length);
  }, [changeSlide, slides.length]);

  const prevSlide = useCallback(() => {
    changeSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  }, [changeSlide, slides.length]);

  const selectSlide = useCallback(
    (index) => {
      if (index === current) return;
      changeSlide(() => index);
    },
    [changeSlide, current]
  );

  useEffect(() => {
    if (isPaused || slides.length <= 1) return;

    const timer = setInterval(() => {
      nextSlide();
    }, 4500);

    return () => clearInterval(timer);
  }, [isPaused, nextSlide, slides.length]);

  useEffect(() => {
    return () => clearTransitionTimeout();
  }, []);

  if (!slides.length) return null;

  const project = slides[current];

  return (
    <div
      className="relative w-full min-w-0 max-w-full"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
    >
      <div className="w-full overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-lg">
        <Link href={`/portfolio/${project.id}`} className="block">
          <div
            className={`relative h-[300px] w-full transition-opacity duration-300 sm:h-[420px] lg:h-[500px] ${
              isVisible ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={project.cover}
              alt={project.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700"
            />

            {project.videos?.length > 0 && (
              <div className="absolute right-3 top-3 rounded-full bg-black/75 px-3.5 py-1.5 text-xs font-medium text-white sm:right-4 sm:top-4 sm:px-4 sm:py-2 sm:text-sm">
                ▶ Відео
              </div>
            )}

            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-4 pt-14 text-white sm:p-6 sm:pt-16">
              <p className="mb-1.5 inline-block rounded-md bg-black/45 px-2 py-0.5 text-xs font-medium text-amber-300 sm:mb-2 sm:text-sm">
                {project.category}
              </p>

              <h3 className="text-lg font-bold leading-snug sm:text-2xl">
                {project.title}
              </h3>
            </div>
          </div>
        </Link>
      </div>

      {/* стрілки */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Попередній проєкт"
        className="absolute left-3 top-[150px] flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow-lg transition hover:bg-white sm:left-4 sm:top-[210px] sm:h-12 sm:w-12 lg:top-[250px]"
      >
        <ChevronLeft size={20} />
      </button>

      <button
        type="button"
        onClick={nextSlide}
        aria-label="Наступний проєкт"
        className="absolute right-3 top-[150px] flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow-lg transition hover:bg-white sm:right-4 sm:top-[210px] sm:h-12 sm:w-12 lg:top-[250px]"
      >
        <ChevronRight size={20} />
      </button>

      {/* індикатори */}
      <div className="mx-auto mt-4 flex max-w-full flex-wrap items-center justify-center gap-1.5 px-2 sm:mt-5 sm:gap-2">
        {slides.map((item, index) => (
          <button
            key={item.id ?? index}
            type="button"
            onClick={() => selectSlide(index)}
            aria-label={`Перейти до слайда ${index + 1}`}
            className={`h-2 rounded-full transition-all ${
              current === index
                ? "w-6 bg-orange-500 sm:w-8"
                : "w-2 bg-orange-300 hover:bg-orange-400"
            }`}
          />
        ))}
      </div>

      <div className="mt-5 text-center sm:mt-6">
        <Link
          href="/portfolio"
          className="inline-block rounded-xl bg-orange-500 px-6 py-3 font-medium text-white transition hover:bg-orange-600"
        >
          Переглянути всі роботи
        </Link>
      </div>
    </div>
  );
}