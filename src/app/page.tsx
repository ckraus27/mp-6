import Header from './Header';
import Link from "next/link"

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 text-black">
      <Header />

      <div className="flex flex-col items-center p-8">
          <h1 className="text-2xl font-bold">
            Hello!
          </h1>
          <p className="mt-2">
            Sign in with GitHub
          </p>
        <Link
            href="/login/github"
            className="mt-4 text-blue-600 underline"
        >
          Continue with GitHub
        </Link>
      </div>
    </main>
  );
}
