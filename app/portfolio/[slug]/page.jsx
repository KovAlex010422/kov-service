import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import Header from "@/src/components/layout/Header";
import Footer from "@/src/components/sections/Footer/Footer";
import Gallery from "@/src/components/portfolio/Gallery";

import { projects } from "@/src/data/projects";

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.id,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params; // якщо папка називається [id], заміни slug на id

  const project = projects.find((item) => item.id === slug);

  if (!project) {
    return {};
  }

  return {
    title: project.title,
    description: project.description?.slice(0, 160),
    alternates: {
      canonical: `/portfolio/${project.id}`,
    },
  };
}

export default async function ProjectPage({
  params,
}) {
  const { slug } = await params;

  const project = projects.find(
    (item) => item.id === slug
  );

  if (!project) {
    notFound();
  }

  return (
    <>
      <Header />

      <main className="py-24">
        <div className="max-w-6xl mx-auto px-6">

          <Link
            href="/portfolio"
            className="
              inline-flex
              items-center
              gap-2
              mb-8
              text-orange-500
              hover:text-orange-600
            "
          >
            ← Повернутися до портфоліо
          </Link>

          <h1 className="text-5xl font-bold mb-4">
            {project.title}
          </h1>

          <p className="text-orange-500 mb-2">
            {project.category}
            {project.year &&
              ` • ${project.year}`}
          </p>

          <p className="whitespace-pre-line text-gray-600 leading-relaxed">
            {project.description}
          </p>
          {project.images?.length > 0 && (
            <Gallery
              images={project.images}
              title={project.title}
            />
          )}

          {project.videos?.length > 0 && (
            <>
              <h2 className="text-3xl font-bold mb-6">
                Відео роботи
              </h2>

              <div className="space-y-8">
                {project.videos.map(
                  (video, index) => (
                    <iframe
                      key={index}
                      src={video}
                      title={`video-${index}`}
                      className="
                        w-full
                        aspect-video
                        rounded-2xl
                        shadow-lg
                      "
                      allowFullScreen
                    />
                  )
                )}
              </div>
            </>
          )}
          <div
            className="
    mt-20
    p-8
    rounded-3xl
    bg-orange-50
    border
    border-orange-100
    text-center
  "
          >
            <h2
              className="
      text-3xl
      font-bold
      mb-4
    "
            >
              Сподобалась ця робота?
            </h2>

            <p
              className="
      text-slate-600
      mb-6
    "
            >
              Зв'яжіться з нами для консультації та
              розрахунку вартості виконання робіт.
            </p>

            <Link
              href="/#request"
              className="
      inline-block
      bg-orange-500
      hover:bg-orange-600
      text-white
      px-8
      py-4
      rounded-xl
      transition
    "
            >
              Замовити консультацію
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}