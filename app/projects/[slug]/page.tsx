import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { FaGithubSquare } from "react-icons/fa";
import { projectsData } from "@/lib/data";

type ProjectPageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export default function ProjectPage({ params }: ProjectPageProps) {
  const project = projectsData.find((entry) => entry.slug === params.slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col px-4 py-20 sm:px-6 lg:px-8">
      <Link
        href="/#projects"
        className="mb-8 inline-flex w-fit items-center gap-2 rounded-full border border-black/10 bg-white px-5 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100 dark:border-white/10 dark:bg-white/10 dark:text-white/80 dark:hover:bg-white/20"
      >
        Back to projects
      </Link>

      <section className="overflow-hidden rounded-3xl border border-black/5 bg-gray-100 shadow-sm dark:border-white/10 dark:bg-white/10">
        <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:p-12">
          <div className="flex flex-col justify-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-gray-500 dark:text-white/40">
              Project detail
            </p>
            <h1 className="text-3xl font-semibold tracking-tight text-gray-900 sm:text-5xl dark:text-white">
              {project.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-gray-700 dark:text-white/70 sm:text-lg">
              {project.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-black/[0.75] px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white dark:text-white/80"
                >
                  {tag}
                </span>
              ))}
            </div>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex w-fit items-center gap-3 rounded-full bg-gray-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-950 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
            >
              <FaGithubSquare className="text-xl" />
              View on GitHub
            </a>
          </div>

          <div className="relative min-h-[20rem] overflow-hidden rounded-2xl bg-white shadow-xl dark:bg-black/20 sm:min-h-[28rem]">
            <Image
              src={project.imageUrl}
              alt={project.title}
              fill
              quality={95}
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </main>
  );
}