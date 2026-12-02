import Link from "next/link";

export default function Header() {
    return (
        <header className="w-full border-b p-6">
            <Link href="/" className="text-3xl font-bold">
                GitHub OAuth Application
            </Link>
        </header>
    )
}