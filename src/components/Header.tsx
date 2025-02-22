/* eslint-disable import/no-extraneous-dependencies */
import Link from "next/link";
import { signIn } from "next-auth/react";
import { signOut } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Image from "next/image";

const Header = () => {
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
  const router = useRouter();

  const handleLogin = () => {
    router.push("/auth/login");
  };

  const handleLogout = async () => {
    await signOut({ redirect: false });
    router.push("/");
  };

  useEffect(() => {
    setIsLoggedIn(status === "authenticated");
  }, [status]);

  return (
    <header className="px-8 py-4">
      <nav className="flex justify-between">
        <Link href="/">
          <Image
            src="/assets/images/logo.png"
            alt="Logo"
            width={2510}
            height={386}
            className="h-[2em] w-auto focus:outline-none"
            priority
          />
        </Link>

        <ul className="flex space-x-4 text-center items-center text-sm sm:text-xs">
          <li>
            <Link className="text-white" href="/">
              Home
            </Link>
          </li>
          <li>
            <Link className="text-white" href="/collection">
              Library Collection
            </Link>
          </li>
          <li>
            <Link className="text-white" href="/source">
              Source Management
            </Link>
          </li>
          <li>
            <Link className="text-white" href="/guide">
              Useful Materials
            </Link>
          </li>
          <li>
            <Link className="text-white" href="/contact">
              Contact Us
            </Link>
          </li>
          <li className="ml-auto">
            {isLoggedIn ? (
              <>
                <span className="text-white">Hi, {session?.user?.name}!</span>
                <button onClick={handleLogout} className="text-white mx-4">
                  Logout
                </button>
              </>
            ) : (
              <button onClick={handleLogin} className="text-white">
                Login
              </button>
            )}
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
