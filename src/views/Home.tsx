"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Leaf, ShieldCheck, Truck, Droplets, ArrowRight, FileText, Phone, MapPin } from "lucide-react";
import { useListProducts, useListCategories, type Category, type Product } from "@/lib/firebase-hooks";
import { CONTACT_EMAIL } from "@/lib/site-contact";
import { HERO_IMAGE, QUALITY_IMAGE } from "@/lib/site";
import { ProductCard } from "@/components/ui/ProductCard";
import { BrandLogo } from "@/components/ui/BrandLogo";

export default function Home({
  initialProducts,
  initialCategories,
}: {
  initialProducts?: Product[];
  initialCategories?: Category[];
}) {
  const { data: products, isPending } = useListProducts(undefined, initialProducts);
  useListCategories(initialCategories);

  // Mock featured products if API fails or is empty, else take first 4 bestsellers
  const featuredProducts = products?.filter(p => p.isBestseller).slice(0, 8) || products?.slice(0, 8) || [];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pb-24"
    >
      {/* Hero Section */}
      <section className="px-4 sm:px-6 lg:px-8 pt-6 pb-12">
        <div className="relative w-full max-w-7xl mx-auto rounded-3xl overflow-hidden bg-background shadow-xl shadow-primary/5 border border-border/50 flex flex-col md:flex-row md:items-center md:min-h-[600px]">
          {/* Mobile hero background: soft blue gradient, no product image */}
          <div className="absolute inset-0 bg-gradient-to-br from-sky-50 via-blue-100 to-primary/20 md:hidden" />

          {/* Desktop hero image: absolute background layer */}
          <div className="hidden md:block absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-transparent z-10 w-2/3" />
            <Image
              src={HERO_IMAGE.src}
              alt={HERO_IMAGE.alt}
              fill
              sizes="(min-width: 768px) 70vw, 100vw"
              className="object-contain object-right"
            />
          </div>

          <div className="relative z-20 p-8 md:p-16 lg:p-24 max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
            >
              <div className="mb-6 inline-flex rounded-2xl border border-border/60 bg-background/85 p-3 shadow-lg backdrop-blur-sm">
                <BrandLogo priority imageClassName="h-14 md:h-16" />
              </div>
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-bold tracking-wide mb-6 md:ml-4 md:align-middle">
                Nationwide delivery in Pakistan
              </span>
              <h1 className="text-5xl md:text-7xl font-display font-extrabold text-foreground leading-[1.1] tracking-tight">
                Casper Tissue <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">Pakistan</span>
              </h1>
              <p className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed max-w-lg">
                Soft facial tissue, kitchen rolls, and toilet rolls for homes across Pakistan. Nationwide delivery and Cash on Delivery from Karachi.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <Link href="/products" className="px-8 py-4 rounded-xl font-semibold bg-gradient-to-r from-primary to-primary/80 text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200">
                  Shop Now
                </Link>
                <Link href="/products" className="px-8 py-4 rounded-xl font-semibold bg-secondary text-secondary-foreground hover:bg-secondary/80 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 flex items-center gap-2">
                  Browse Collection <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-muted/30 border-y border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Leaf, title: "100% Virgin Pulp", desc: "Made from sustainably sourced materials" },
              { icon: Droplets, title: "Ultra Soft & Thick", desc: "Premium 3-ply thickness for extra care" },
              { icon: ShieldCheck, title: "Hypoallergenic", desc: "Dermatologically tested for sensitive skin" },
              { icon: Truck, title: "Pakistan Delivery", desc: "Nationwide shipping and Cash on Delivery" },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative flex items-start gap-4 p-6 bg-card rounded-2xl shadow-sm border border-border/50 overflow-hidden"
              >
                <div className="bg-primary/10 p-3 rounded-xl">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">Featured Products</h2>
            <p className="text-muted-foreground mt-2">Facial tissue, kitchen rolls, toilet rolls, and everyday care.</p>
          </div>
          <Link href="/products" className="hidden sm:flex items-center gap-2 font-semibold text-primary hover:text-primary/80 transition-colors">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
          {featuredProducts.length === 0 && isPending ? (
            [1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
              <div key={item} className="bg-muted animate-pulse rounded-2xl aspect-[3/4]" />
            ))
          ) : null}
          {featuredProducts.length === 0 && !isPending ? (
            <div className="col-span-full rounded-2xl border border-dashed border-border bg-muted/30 py-12 text-center">
              <h3 className="text-lg font-semibold text-foreground">No products found.</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                New products will appear here as soon as they are added to the catalog.
              </p>
            </div>
          ) : null}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Link href="/products" className="inline-flex items-center gap-2 font-semibold text-primary hover:text-primary/80 transition-colors">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Quality Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="rounded-3xl overflow-hidden relative bg-foreground text-background flex flex-col md:flex-row md:items-center">
          {/* Mobile banner image: normal flow, contained aspect ratio */}
          <div className="relative w-full aspect-[16/9] md:hidden">
            <Image
              src={QUALITY_IMAGE.src}
              alt={QUALITY_IMAGE.alt}
              fill
              sizes="100vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground via-foreground/10 to-transparent" />
          </div>

          <div className="p-10 md:p-16 lg:p-20 md:w-1/2 relative z-10">
            <div className="mb-6 inline-flex rounded-2xl border border-background/20 bg-background/95 p-3 shadow-lg">
              <BrandLogo imageClassName="h-14" />
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">The Difference is in the Details.</h2>
            <p className="text-background/80 text-lg leading-relaxed mb-8">
              Every Casper tissue goes through a rigorous quality check to ensure you get the plush, lint-free experience you deserve. Because your skin shouldn't settle for less.
            </p>
            <Link href="/products" className="inline-block px-8 py-4 rounded-xl font-semibold bg-background text-foreground hover:bg-background/90 transition-colors">
              Discover Quality
            </Link>
          </div>

          {/* Desktop banner image: absolute background layer */}
          <div className="hidden md:block md:w-1/2 w-full h-64 md:h-auto absolute right-0 inset-y-0 opacity-40 md:opacity-100 mix-blend-overlay md:mix-blend-normal">
            <Image
              src={QUALITY_IMAGE.src}
              alt=""
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-foreground to-transparent hidden md:block"></div>
          </div>
        </div>
      </section>

      {/* Store Policies and Contact */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-3xl border border-border/60 bg-card p-8 shadow-sm md:p-10">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <FileText className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-3xl font-display font-bold text-foreground">Policies You Can Review Anytime</h2>
                <p className="mt-1 text-sm text-muted-foreground">Transparent information for payments, delivery, privacy, and customer care.</p>
              </div>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                "Privacy Policy",
                "Return & Refund Policy",
                "Shipping & Service Policy",
                "Terms & Conditions",
              ].map((item) => (
                <div key={item} className="rounded-2xl border border-border/50 bg-muted/30 px-5 py-4 text-sm font-medium text-foreground">
                  {item}
                </div>
              ))}
            </div>

            <Link
              href="/policies"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground transition-transform duration-200 hover:-translate-y-0.5"
            >
              View Full Policies <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="rounded-3xl border border-border/60 bg-muted/20 p-8 shadow-sm md:p-10">
            <h2 className="text-2xl font-display font-bold text-foreground">Local Office & Contact</h2>
            <div className="mt-6 space-y-5">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">03128513901</p>
                  <p className="text-sm text-muted-foreground">
                    {CONTACT_EMAIL || "Contact email not configured"}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Gulshan-e-Iqbal Block 3</p>
                  <p className="text-sm text-muted-foreground">Karachi, Pakistan, near Patel Hospital</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
