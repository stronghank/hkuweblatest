/* eslint-disable import/no-extraneous-dependencies */
import Logo from "./Logo";
import Navbar from "./Navbar";

const Header = () => {
  return (
    <header className="px-4 py-2 md:px-4 md:py-4">
      <nav className="relative flex flex-wrap items-center justify-between">
        <Logo />
        <Navbar />
      </nav>
    </header>
  );
};

export default Header;
