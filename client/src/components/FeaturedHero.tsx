import React from 'react'
import Image from "next/image";
import Link from "next/link";

const FeaturedHero = () => {
  return (
    <section className="relative w-full h-[400px] md:h-[520px]">
      {/* Background Image */}
      <Image
        src="/featured-2.png"
        alt="Featured Product"
        fill
        priority
        className="object-cover object-right"
      />

      {/* Overlay (optional light fade) */}
      <div className="absolute inset-0 bg-white/10" />

      {/* Content */}
      <div className="relative h-full flex items-center">
        <div className="mx-auto w-full px-4 sm:px-8 sm:max-w-xl md:max-w-2xl lg:max-w-3xl xl:max-w-6xl">
          <div className="max-w-xl flex flex-col gap-6">
            <p className="text-xs tracking-[0.35em] text-gray-600 uppercase">
              Women Bestseller List
            </p>

            <h1 className="text-4xl font-semibold leading-tight text-gray-900 sm:text-5xl md:text-6xl">
              New Collection <br /> - New Design
            </h1>

            <div>
              <Link
                href="/products"
                className="inline-flex items-center justify-center border border-rose-500 px-8 py-3 text-sm font-medium tracking-wider text-gray-900 transition hover:bg-rose-500 hover:text-white"
              >
                SHOP NOW
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FeaturedHero
