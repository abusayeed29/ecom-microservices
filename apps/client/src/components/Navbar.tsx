import Image from "next/image";
import Link from "next/link";
import SearchBar from "./SearchBar";
import { Bell, Home, ShoppingCart } from "lucide-react";
import ShoppingCartIcon from "./ShoppingCartIcon";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  SignUpButton,
  UserButton,
} from "@clerk/nextjs";
import ProfileButton from "./ProfileButton";

const Navbar = () => {
  return (

    <header className="fixed top-0 left-0 w-full bg-white border-b border-gray-200 z-50">
      <div className="mx-auto sm:max-w-xl md:max-w-2xl lg:max-w-3xl xl:max-w-6xl">

        <nav className="flex items-center justify-between h-16">
          {/* LEFT */}
          <Link href="/" className="flex items-center">
            <Image
              src="/logo.png"
              alt="TrendLama"
              width={36}
              height={36}
              className="w-6 h-6 md:w-9 md:h-9"
            />
            <p className="hidden md:block text-md font-medium tracking-wider">
              Group2Dev.
            </p>
          </Link>
          {/* RIGHT */}
          <div className="flex items-center gap-6">
            <SearchBar />
            <Link href="/">
              <Home className="w-4 h-4 text-gray-600" />
            </Link>
            <Bell className="w-4 h-4 text-gray-600" />
            <ShoppingCartIcon />
            <SignedOut>
              <SignInButton />
            </SignedOut>
            <SignedIn>
              <ProfileButton />
            </SignedIn>
          </div>
        </nav>

      </div>
    </header>
  );
};

export default Navbar;
