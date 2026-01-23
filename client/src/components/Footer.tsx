import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="w-full bg-gray-800 mt-16">
      <div className="mx-auto sm:max-w-xl md:max-w-2xl lg:max-w-3xl xl:max-w-6xl">
        <div className="flex flex-col items-center gap-8 p-8 md:flex-row md:items-start md:justify-between md:gap-0">

          <div className="flex flex-col gap-4 items-center md:items-start">
            <Link href="/" className="flex items-center">
              <Image src="/logo.png" alt="E-ShopGroup2" width={36} height={36} />
              <p className="hidden md:block text-md font-medium tracking-wider text-white">
                E-ShopGroup2.
              </p>
            </Link>
            <p className="text-sm text-gray-400">© 2026 E-ShopGroup2 | All rights reserved.</p>
            <p className="text-sm text-gray-400">
              Designed & Developed By Group2
            </p>
          </div>

          <div className="flex flex-col gap-4 text-sm text-gray-400 items-center md:items-start">
            <p className="text-sm text-amber-50">Links</p>
            <Link href="/">Homepage</Link>
            <Link href="/">Contact</Link>
            <Link href="/">Terms of Service</Link>
            <Link href="/">Privacy Policy</Link>
          </div>

          <div className="flex flex-col gap-4 text-sm text-gray-400 items-center md:items-start">
            <p className="text-sm text-amber-50">Links</p>
            <Link href="/">All Products</Link>
            <Link href="/">New Arrivals</Link>
            <Link href="/">Best Sellers</Link>
            <Link href="/">Sale</Link>
          </div>

          <div className="flex flex-col gap-4 text-sm text-gray-400 items-center md:items-start">
            <p className="text-sm text-amber-50">Links</p>
            <Link href="/">About</Link>
            <Link href="/">Contact</Link>
            <Link href="/">Blog</Link>
            <Link href="/">Affiliate Program</Link>
          </div>

        </div>
      </div>
    </footer>

  );
};

export default Footer;
