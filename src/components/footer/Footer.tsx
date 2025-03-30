import Link from "next/link";
import { useRouter } from "next/router";
import Logo from "../header/Logo";

export const Footer = () => {
    const router = useRouter();

    return (
        <footer className="w-full bg-gray-800 text-white py-8">
            <div className="container mx-auto px-4 max-w-6xl">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-bold mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link
                                    href="/privacy-policy"
                                    className="text-gray-300 hover:text-white transition duration-200"
                                >
                                    Privacy Policy
                                </Link>
                            </li>
                            <li>
                                <a
                                    href="#"
                                    className="text-gray-300 hover:text-white transition duration-200"
                                >
                                    User Guide (PDF)
                                </a>
                            </li>
                            <li>
                                <Link
                                    href="/contact"
                                    className="text-gray-300 hover:text-white transition duration-200"
                                >
                                    Contact Us
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Information */}
                    <div>
                        <h3 className="text-lg font-bold mb-4">Contact</h3>
                        <p className="mb-2">Email: medfac@hku.hk</p>
                        <p className="mb-2">LKS Faculty of Medicine</p>
                        <p>The University of Hong Kong</p>
                    </div>

                    {/* Partner Logos */}
                    <div>
                        <h3 className="text-lg font-bold mb-4">Partners</h3>
                        <div className="flex space-x-4 items-center">
                            <Logo />
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-700 pt-4 text-center text-sm text-gray-400">
                    © 2025 HKUMed Research Data Collaboration. All rights
                    reserved.
                </div>
            </div>
        </footer>
    );
};
