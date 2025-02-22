import { signOut } from "next-auth/react";
import Link from "next/link";
import router, { useRouter } from "next/router";
import { useState, useEffect } from "react";

export default function Navbar() {
  const { data: session, status } = {
    data: {
      user: {
        name: "Test User",
        email: "test@example.com",
        image: "https://example.com/avatar.jpg",
      },
      expires: "2024-12-31T23:59:59.999Z",
    },
    status: "authenticated", // 可以设置为 "authenticated" 或 "unauthenticated"
  } as const;

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const router = useRouter();

  const handleLogin = () => {
    router.push("/auth/login");
  };

  const handleLogout = async () => {
    await signOut({ redirect: false });
    router.push("/");
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  useEffect(() => {
    setIsLoggedIn(status === "authenticated");
  }, [status]);

  return (
    <>
      {/* 汉堡按钮 */}
      <button
        onClick={toggleMenu}
        className="block min-[860px]:hidden p-2 text-white focus:outline-none"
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
              className="block w-full py-2 text-white hover:text-gray-300"
              href="/"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              className="block w-full py-2 text-white hover:text-gray-300"
              href="/collection"
            >
              Library Collection
            </Link>
          </li>
          <li>
            <Link
              className="block w-full py-2 text-white hover:text-gray-300"
              href="/source"
            >
              Source Management
            </Link>
          </li>
          <li>
            <Link
              className="block w-full py-2 text-white hover:text-gray-300"
              href="/guide"
            >
              Useful Materials
            </Link>
          </li>
          <li>
            <Link
              className="block w-full py-2 text-white hover:text-gray-300"
              href="/contact"
            >
              Contact Us
            </Link>
          </li>
          <li className="md:ml-auto">
            {isLoggedIn ? (
              <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0">
                <span className="text-white">Hi, {session?.user?.name}!</span>
                <button
                  onClick={handleLogout}
                  className="text-white md:mx-4 hover:text-gray-300"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={handleLogin}
                className="text-white hover:text-gray-300"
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
