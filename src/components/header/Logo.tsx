/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import Image from "next/image";
import router, { useRouter } from "next/router";

const Logo = () => {
  const router = useRouter();

  return (
    <Link href="/" className="flex-shrink-0">
      <Image
        src={`${router.basePath}/assets/images/logo.png`}
        alt="Logo"
        width={2510}
        height={386}
        className="h-[1.5em] w-auto lg:h-[2em] focus:outline-none opacity-80 hover:opacity-100 transition duration-200"
        priority
      />
    </Link>
  );
};

export default Logo;
