import Link from "next/link";

const navLinks = [
    { href: "/", label: "Trang chu" },
    { href: "/about", label: "Gioi thieu" },
    { href: "/blog", label: "Blog" },
    { href: "/projects", label: "Du an" },
    { href: "/guestbook", label: "Luu but" },
    { href: "/countries", label: "Countries API" },
    { href: "/contact", label: "Lien he" },
];

export default function Navbar() {
    return (
        <header className="border-b border-zinc-200 bg-white">
            <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-4">
                <Link href="/" className="text-lg font-bold text-zinc-900">
                    Portfolio Lab 3
                </Link>
                <nav className="flex flex-wrap items-center gap-4 text-sm text-zinc-600">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="hover:text-zinc-950 transition-colors"
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>
            </div>
        </header>
    );
}
