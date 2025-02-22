/* eslint-disable import/no-extraneous-dependencies */
import Link from 'next/link';
import { signIn } from 'next-auth/react';
import { signOut } from "next-auth/react";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Background } from '../background/Background';
import { Section } from '../layout/Section';
import { NavbarTwoColumns } from '../navigation/NavbarTwoColumns';
import { Logo } from './Logo';
import { useSession } from 'next-auth/react';
import { useEffect } from 'react';

const Hero = () => {
  const { data: session, status } = {
    data: {
      user: {
        name: "Test User",
        email: "test@example.com",
        image: "https://example.com/avatar.jpg"
      },
      expires: "2024-12-31T23:59:59.999Z"
    },
    status: "authenticated"  // 可以设置为 "authenticated" 或 "unauthenticated"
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
    if (status === "unauthenticated") {
      setIsLoggedIn(false);;
    }else{
      setIsLoggedIn(true);
    }
  }, [status]);

  return (
    <header>
      <nav className="flex justify-between">
        <Link href="/">
          {<Logo />}
        </Link>
        
        <ul className="flex space-x-4 text-center items-center">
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
                <><span className="text-white">Hi, {session?.user?.name}!</span><button onClick={handleLogout} className="text-white mx-4">
                  Logout
                </button></>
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

export { Hero };
