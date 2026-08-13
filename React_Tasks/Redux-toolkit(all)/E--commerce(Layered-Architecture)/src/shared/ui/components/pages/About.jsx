import React from "react";
import {
  ShieldCheck,
  Truck,
  Headphones,
  PackageCheck,
} from "lucide-react";

const About = () => {
  return (
    <section className="min-h-screen py-20 px-6">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-16 text-center">
          <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-1.5 text-sm font-semibold text-cyan-400">
            About ShopVerse
          </span>

          <h1 className="mt-6 text-4xl font-black text-white md:text-5xl">
            Shopping Made
            <span className="text-cyan-400"> Simple & Secure</span>
          </h1>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-zinc-400">
            At ShopVerse, we believe online shopping should be fast, secure,
            and enjoyable. We carefully bring together quality products,
            affordable prices, and a seamless shopping experience—all in one
            place.
          </p>
        </div>

        {/* About Section */}
        <div className="grid items-center gap-14 lg:grid-cols-2">
          {/* Image */}
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#15151d] shadow-2xl shadow-black/30">
            <img
              src="/laura-chouette-fPL339HWo68-unsplash.jpg"
              alt="About ShopVerse"
              className="h-[500px] w-full object-cover transition duration-500 hover:scale-105"
            />
          </div>

          {/* Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-white">
                Who We Are
              </h2>

              <p className="mt-4 leading-8 text-zinc-400">
                ShopVerse is a modern e-commerce platform created to make online
                shopping easier than ever. From everyday essentials to trending
                products, we focus on delivering quality, reliability, and value
                with every purchase.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-white">
                Our Mission
              </h2>

              <p className="mt-4 leading-8 text-zinc-400">
                Our mission is to provide customers with premium products,
                secure payments, fast shipping, and exceptional support while
                creating an effortless shopping experience from start to finish.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-[#15151d] p-5">
                <ShieldCheck className="mb-3 text-cyan-400" size={32} />
                <h3 className="font-semibold text-white">
                  Secure Shopping
                </h3>
                <p className="mt-2 text-sm text-zinc-400">
                  Safe payments and trusted checkout every time.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#15151d] p-5">
                <Truck className="mb-3 text-cyan-400" size={32} />
                <h3 className="font-semibold text-white">
                  Fast Delivery
                </h3>
                <p className="mt-2 text-sm text-zinc-400">
                  Quick and reliable shipping across locations.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-3xl border border-white/10 bg-[#15151d] p-8 text-center transition hover:border-cyan-400/40">
            <PackageCheck
              size={40}
              className="mx-auto mb-4 text-cyan-400"
            />
            <h3 className="text-4xl font-black text-white">500+</h3>
            <p className="mt-2 text-zinc-400">Premium Products</p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#15151d] p-8 text-center transition hover:border-cyan-400/40">
            <Headphones
              size={40}
              className="mx-auto mb-4 text-cyan-400"
            />
            <h3 className="text-4xl font-black text-white">1000+</h3>
            <p className="mt-2 text-zinc-400">Happy Customers</p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#15151d] p-8 text-center transition hover:border-cyan-400/40">
            <ShieldCheck
              size={40}
              className="mx-auto mb-4 text-cyan-400"
            />
            <h3 className="text-4xl font-black text-white">24/7</h3>
            <p className="mt-2 text-zinc-400">Customer Support</p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#15151d] p-8 text-center transition hover:border-cyan-400/40">
            <Truck
              size={40}
              className="mx-auto mb-4 text-cyan-400"
            />
            <h3 className="text-4xl font-black text-white">Fast</h3>
            <p className="mt-2 text-zinc-400">Nationwide Delivery</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;