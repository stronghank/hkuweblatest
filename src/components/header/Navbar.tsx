import { isAdminUser } from "@/utils/utils";
import { signIn, signOut, useSession } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/router";
import { useState, useEffect } from "react";

export default function Navbar() {
    const { data: session, status } = useSession();
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const router = useRouter();

    const handleLogin = async () => {
        await signIn(undefined, { callbackUrl: "/hkuwebcatalog" });
    };

    const handleLogout = async () => {
        await signOut({ redirect: true, callbackUrl: "/hkuwebcatalog" });
    };

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    useEffect(() => {
        setIsLoggedIn(status === "authenticated");
    }, [status]);

    const isActivePage = (path: string) => router.pathname === path;

    return (
        <>
            <button
                onClick={toggleMenu}
                className="block min-[860px]:hidden p-2 text-white focus:outline-none transition-transform duration-100 hover:scale-110"
                aria-label="Toggle menu"
            >
                <svg
                    className="h-6 w-6"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    {isMenuOpen ? (
                        <path d="M6 18L18 6M6 6l12 12" />
                    ) : (
                        <path d="M4 6h16M4 12h16M4 18h16" />
                    )}
                </svg>
            </button>

            <div
                className={`${isMenuOpen ? "block" : "hidden"} w-full min-[860px]:flex min-[860px]:w-auto min-[860px]:items-center`}
            >
                <ul className="flex flex-col space-y-2 min-[860px]:flex-row min-[860px]:space-x-4 min-[860px]:space-y-0 text-center items-center text-xs lg:text-sm">
                    <li>
                        <Link
                            className={`${isActivePage("/") ? "active" : ""} link`}
                            href="/"
                        >
                            Home
                        </Link>
                    </li>
                    <li>
                        <Link
                            className={`${isActivePage("/collection") ? "active" : ""} link`}
                            href="/collection"
                        >
                            Library Collection
                        </Link>
                    </li>
                    <li>
                        <Link
                            className={`${isActivePage("/source") ? "active" : ""} link`}
                            href="/source"
                        >
                            Management
                        </Link>
                    </li>
                    <li>
                        <Link
                            className={`${isActivePage("/guide") ? "active" : ""} link`}
                            href="/guide"
                        >
                            Help
                        </Link>
                    </li>
                    <li>
                        <Link
                            className={`${isActivePage("/contact") ? "active" : ""} link`}
                            href="/contact"
                        >
                            Contact
                        </Link>
                    </li>
                    {isAdminUser(session?.user ?? null) && (
                        <li>
                            <Link
                                className={`${isActivePage("/analysis") ? "active" : ""} link`}
                                href="/analysis"
                            >
                                Analysis
                            </Link>
                        </li>
                    )}

                    <div className="min-[860px]:h-8 min-[860px]:w-px min-[860px]:bg-gray-300 min-[860px]:mx-4 min-[860px]:opacity-30" />
                    <li className="md:ml-auto">
                        {isLoggedIn ? (
                            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 bg-teal-600 rounded-lg px-4 py-2 transition-colors duration-100 hover:bg-teal-500">
                                <span className="text-white font-medium">
                                    Hi, {session?.user?.name}!
                                </span>
                                <button
                                    onClick={handleLogout}
                                    className="text-white md:ml-4 hover:text-gray-300 transition-colors duration-100"
                                >
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <button
                                onClick={handleLogin}
                                className="bg-teal-600 text-white px-6 py-2 rounded-lg transition-all duration-100 hover:bg-teal-500 hover:shadow-lg active:transform active:translate-y-0.5"
                            >
                                Login
                            </button>
                        )}
                    </li>
                </ul>
            </div>
        </>
    );
}
