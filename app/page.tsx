export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-4xl font-bold mb-4">
        Hello World App
      </h1>
      <p className="text-lg text-gray-600 mb-8">
        Welcome to your new project, powered by Next.js 16.
      </p>
      <a
        href="https://nextjs.org/docs"
        className="text-blue-600 hover:underline"
        target="_blank"
        rel="noopener noreferrer"
      >
        Read the Next.js docs &rarr;
      </a>
    </main>
  );
}
