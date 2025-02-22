/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import Image from "next/image";

const Logo = () => {
  return (
    <Link href="/" className="flex-shrink-0">
      <Image
        src="/assets/images/logo.png"
        alt="Logo"
        width={2510}
        height={386}
        className="h-[1.5em] w-auto lg:h-[2em] focus:outline-none"
        priority
      />
    </Link>
  );
};

export default Logo;
