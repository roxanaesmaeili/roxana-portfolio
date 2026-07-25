import Image from "next/image";
import SocialLinks from "@/components/SocialLinks";

export default function Hero() {
  return (
    <section className="flex min-h-screen items-center justify-center bg-white px-6 pt-12 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-white">
      <div className="max-w-4xl text-center">
        <Image
          src="/images/profile/profile.jpg"
          alt="Roxana Esmaeili"
          width={180}
          height={180}
          priority
          className="mx-auto mb-8 h-44 w-44 rounded-full border-4 border-white object-cover shadow-2xl transition duration-300 hover:scale-105 dark:border-slate-700"
        />

        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-blue-900 dark:text-blue-400">
          Data Science · Artificial Intelligence · Analytics
        </p>

        <h1 className="bg-gradient-to-r from-slate-950 via-blue-900 to-slate-700 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent drop-shadow-lg dark:from-white dark:via-blue-300 dark:to-slate-300 sm:text-7xl">
          Roxana Esmaeili
        </h1>

        <h2 className="mt-6 text-xl font-medium text-slate-600 dark:text-slate-300 sm:text-2xl">
          Final-year Data Science & AI Student
        </h2>

        <p className="mt-2 text-base font-medium text-blue-900 dark:text-blue-400">
          University of Portsmouth
        </p>

        <p className="mt-2 text-sm font-semibold text-blue-900 dark:text-blue-400">
          Expected First Class Honours
        </p>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
          Building practical AI, machine learning and data analytics solutions
          that transform complex data into meaningful insights and real-world
          impact.
        </p>

        <SocialLinks />

        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          ...
        </div>
      </div>
    </section>
  );
}