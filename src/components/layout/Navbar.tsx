"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { Search, ShoppingBag, Menu, X, ChevronDown, Heart, User } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import { Logo } from "@/components/Logo";
import { SafeImage } from "@/components/ui/SafeImage";
import { products, MAISONS } from "@/data/products";
import { WARRANTY_YEARS } from "@/lib/constants";
import { formatINR, formatMaisonDisplay } from "@/lib/format";

const navLinks = [
  { label: "Shop", href: "/shop" },
  { label: "Brands", href: "/shop", isBrands: true },
  { label: "New Arrivals", href: "/shop?sort=newest" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "FAQ", href: "/faq" },
];

const announcements = [
  "COMPLIMENTARY INSURED DISPATCH ACROSS INDIA",
  "AUTHENTICATED TIMEPIECES",
  `${WARRANTY_YEARS}-YEAR MAISON WARRANTY`,
];

function subscribeWishlist(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("mv-wishlist-updated", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("mv-wishlist-updated", callback);
    window.removeEventListener("storage", callback);
  };
}

function getWishlistSnapshot(): number {
  if (typeof window === "undefined") return 0;
  try {
    const raw = window.localStorage.getItem("mv-wishlist");
    const list = raw ? (JSON.parse(raw) as string[]) : [];
    return Array.isArray(list) ? list.length : 0;
  } catch {
    return 0;
  }
}

export function Navbar() {
  const { itemCount, isHydrated, openDrawer } = useCart();
  const wishlistCount = useSyncExternalStore(
    subscribeWishlist,
    getWishlistSnapshot,
    () => 0
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileBrandsOpen, setMobileBrandsOpen] = useState(false);
  const [brandsOpen, setBrandsOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [announcementIdx, setAnnouncementIdx] = useState(0);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const onMouseDown = (e: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target as Node)
      ) {
        setSearchFocused(false);
      }
    };
    window.addEventListener("mousedown", onMouseDown);
    return () => window.removeEventListener("mousedown", onMouseDown);
  }, []);

  const searchMatches =
    searchQuery.trim().length > 0
      ? products
          .filter((p) => {
            const q = searchQuery.trim().toLowerCase();
            return (
              p.name.toLowerCase().includes(q) ||
              p.brand.toLowerCase().includes(q) ||
              (p.reference ? p.reference.toLowerCase().includes(q) : false)
            );
          })
          .slice(0, 5)
      : [];

  useEffect(() => {
    const timer = setInterval(() => {
      setAnnouncementIdx((i) => (i + 1) % announcements.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen && !brandsOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setBrandsOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen, brandsOpen]);

  if (pathname === "/checkout") {
    return null;
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed) {
      router.push(`/shop?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/shop");
    }
    setMobileOpen(false);
  };

  return (
    <>
      {/* Top Announcement Bar (scrolls away naturally) */}
      <div className="flex h-8 items-center justify-center overflow-hidden border-b border-outline-subtle bg-surface-card px-3 text-center">
        <p className="whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.15em] text-primary sm:hidden">
          {announcements[announcementIdx]}
        </p>
        <p className="hidden truncate text-[11px] font-medium uppercase tracking-[0.2em] text-primary sm:block">
          COMPLIMENTARY INSURED DISPATCH ACROSS INDIA &nbsp;•&nbsp; AUTHENTICATED TIMEPIECES &nbsp;•&nbsp; {WARRANTY_YEARS}-YEAR MAISON WARRANTY
        </p>
      </div>

      {/* Main Sticky Glass Header */}
      <header className="sticky top-0 z-50 border-b border-outline-subtle bg-surface/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          {/* Mobile Menu Toggle (left on mobile) */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sm border border-outline-subtle p-2 text-neutral-200 transition-colors hover:border-outline-gold hover:text-primary lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>

          {/* Logo (centered on mobile, left on desktop) */}
          <Logo variant="mobile" className="md:hidden" />
          <Logo variant="header" className="hidden md:inline-flex" />

          {/* Desktop Navigation */}
          <nav
            aria-label="Main Navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {navLinks.map((link) => {
              if (link.isBrands) {
                return (
                  <div
                    key={link.label}
                    className="relative"
                    onMouseEnter={() => setBrandsOpen(true)}
                    onMouseLeave={() => setBrandsOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => setBrandsOpen((o) => !o)}
                      aria-expanded={brandsOpen}
                      className={`group relative inline-flex items-center gap-1 py-1 text-xs font-medium uppercase tracking-widest transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                        brandsOpen ? "text-primary" : "text-neutral-300"
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronDown className="h-3 w-3" />
                      <span
                        className={`absolute bottom-0 left-0 h-[1.5px] bg-primary transition-all duration-300 ${
                          brandsOpen ? "w-full" : "w-0 group-hover:w-full"
                        }`}
                      />
                    </button>

                    {brandsOpen && (
                      <div className="absolute left-0 top-full z-50 w-[460px] pt-2">
                        <div className="rounded-sm border border-outline-gold-subtle bg-surface-card p-5 shadow-2xl">
                          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
                            Select a Maison
                          </p>
                          <div className="grid grid-cols-2 gap-x-6 gap-y-2">
                            {MAISONS.map((brand) => {
                              const count = products.filter(
                                (p) => p.brand === brand
                              ).length;
                              return (
                                <Link
                                  key={brand}
                                  href={`/shop?brand=${encodeURIComponent(
                                    brand
                                  )}`}
                                  onClick={() => setBrandsOpen(false)}
                                  className="flex items-center justify-between rounded-sm px-2 py-1 text-xs text-neutral-300 transition-colors hover:bg-surface-elevated hover:text-primary"
                                >
                                  <span className="truncate">
                                    {formatMaisonDisplay(brand)}
                                  </span>
                                  <span className="text-[11px] text-neutral-500">
                                    ({count})
                                  </span>
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              // Exact single-route active matching (never active on "/")
              const isActive =
                link.href === "/shop"
                  ? pathname === "/shop"
                  : link.href === "/about"
                  ? pathname === "/about"
                  : link.href === "/contact"
                  ? pathname === "/contact"
                  : link.href === "/faq"
                  ? pathname === "/faq"
                  : false;

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`group relative py-1 text-xs font-medium uppercase tracking-widest transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    isActive ? "text-primary" : "text-neutral-300"
                  }`}
                >
                  <span>{link.label}</span>
                  <span
                    className={`absolute bottom-0 left-0 h-[1.5px] bg-primary transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Search & Cart */}
          <div className="flex items-center gap-3 sm:gap-4">
            <div ref={searchContainerRef} className="relative hidden md:block">
              <form
                onSubmit={handleSearch}
                className="flex items-center rounded-sm border border-outline-subtle bg-surface-card px-3 py-1.5 transition-colors focus-within:border-primary/60"
                role="search"
              >
                <Search className="mr-2 h-3.5 w-3.5 text-outline" />
                <input
                  type="search"
                  value={searchQuery}
                  onFocus={() => setSearchFocused(true)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchFocused(true);
                  }}
                  placeholder="Search reference or brand..."
                  aria-label="Search reference or brand"
                  className="w-44 bg-transparent text-xs text-neutral-100 placeholder:text-outline focus:outline-none lg:w-56"
                />
              </form>

              {searchFocused && searchQuery.trim().length > 0 && (
                <div className="absolute right-0 top-full z-50 mt-2 w-80 rounded-sm border border-outline-gold-subtle bg-surface-card p-2 shadow-2xl">
                  {searchMatches.length === 0 ? (
                    <p className="px-3 py-4 text-center text-xs text-neutral-400">
                      No matching timepieces found.
                    </p>
                  ) : (
                    <ul className="divide-y divide-outline-subtle">
                      {searchMatches.map((match) => (
                        <li key={match.id}>
                          <Link
                            href={`/product/${match.slug}`}
                            onClick={() => setSearchFocused(false)}
                            className="flex items-center gap-3 rounded-sm p-2 transition-colors hover:bg-surface-elevated"
                          >
                            <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-sm bg-surface-elevated">
                              <SafeImage
                                src={match.images[0]}
                                alt={`${match.brand} ${match.name}`}
                                fallbackTitle={match.name}
                                fill
                                sizes="40px"
                                className="object-cover"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-[10px] font-medium uppercase tracking-wider text-primary">
                                {formatMaisonDisplay(match.brand)}
                                {match.reference ? ` · ${match.reference}` : ""}
                              </p>
                              <p className="truncate text-xs font-medium text-neutral-100">
                                {match.name}
                              </p>
                            </div>
                            <span className="shrink-0 text-xs font-semibold text-neutral-100">
                              {formatINR(match.price)}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>

            <Link
              href="/track-order"
              aria-label="Track guest order"
              title="Track Guest Order"
              className="hidden items-center justify-center rounded-sm border border-outline-subtle bg-surface-card p-2 text-neutral-200 transition-colors hover:border-outline-gold hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:flex"
            >
              <User className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              href="/wishlist"
              aria-label={`View wishlist with ${wishlistCount} saved items`}
              className="relative flex items-center gap-1.5 rounded-sm border border-outline-subtle bg-surface-card px-3 py-2 text-neutral-200 transition-colors hover:border-outline-gold hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Heart
                className={`h-4 w-4 ${
                  wishlistCount > 0 ? "fill-primary text-primary" : ""
                }`}
              />
              <span
                className={`text-xs font-medium ${
                  wishlistCount > 0
                    ? "rounded-full bg-primary px-1.5 py-0.5 text-[10px] font-semibold text-surface"
                    : ""
                }`}
              >
                {wishlistCount}
              </span>
            </Link>

            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Open shopping cart with ${
                isHydrated ? itemCount : 0
              } items`}
              className="relative flex items-center gap-1.5 rounded-sm border border-outline-subtle bg-surface-card px-3 py-2 text-neutral-200 transition-colors hover:border-outline-gold hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <ShoppingBag className="h-4 w-4" />
              <span
                className={`text-xs font-medium ${
                  isHydrated && itemCount > 0
                    ? "rounded-full bg-primary px-1.5 py-0.5 text-[10px] font-semibold text-surface"
                    : ""
                }`}
              >
                {isHydrated ? itemCount : 0}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div
            id="mobile-nav-drawer"
            className="fixed inset-x-0 top-[calc(2rem+61px)] z-50 h-[calc(100dvh-2rem-61px)] overflow-y-auto border-t border-outline-subtle bg-surface-card px-4 py-5 lg:hidden"
          >
            <form
              onSubmit={handleSearch}
              className="mb-4 flex items-center rounded-sm border border-outline-subtle bg-surface px-3 py-2.5 focus-within:border-primary"
              role="search"
            >
              <Search className="mr-2 h-4 w-4 text-outline" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search reference or brand..."
                aria-label="Search reference or brand"
                className="w-full bg-transparent text-base text-neutral-100 placeholder:text-outline focus:outline-none sm:text-sm"
              />
            </form>
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {navLinks.map((link) => {
                if (link.isBrands) {
                  return (
                    <div
                      key={link.label}
                      className="border-b border-outline-subtle/50 py-1"
                    >
                      <Link
              href="/track-order"
              aria-label="Track guest order"
              title="Track Guest Order"
              className="hidden items-center justify-center rounded-sm border border-outline-subtle bg-surface-card p-2 text-neutral-200 transition-colors hover:border-outline-gold hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:flex"
            >
              <User className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              href="/wishlist"
              aria-label={`View wishlist with ${wishlistCount} saved items`}
              className="relative flex min-h-[38px] items-center gap-1.5 rounded-sm border border-outline-subtle bg-surface-card px-2.5 py-2 text-neutral-200 transition-colors hover:border-outline-gold hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Heart
                className={`h-4 w-4 ${
                  wishlistCount > 0 ? "fill-primary text-primary" : ""
                }`}
              />
              {wishlistCount > 0 && (
                <span className="rounded-full bg-primary px-1.5 py-0.5 text-[10px] font-semibold text-surface">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <button
                        type="button"
                        onClick={() => setMobileBrandsOpen((o) => !o)}
                        aria-expanded={mobileBrandsOpen}
                        className="flex min-h-[44px] w-full items-center justify-between text-sm font-medium uppercase tracking-widest text-neutral-200 hover:text-primary"
                      >
                        <span>Brands</span>
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${
                            mobileBrandsOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {mobileBrandsOpen && (
                        <div className="grid grid-cols-2 gap-2 pb-3 pl-2">
                          {MAISONS.map((brand) => (
                            <Link
                              key={brand}
                              href={`/shop?brand=${encodeURIComponent(brand)}`}
                              onClick={() => setMobileOpen(false)}
                              className="py-1.5 text-xs text-neutral-300 hover:text-primary"
                            >
                              {brand}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[44px] items-center border-b border-outline-subtle/50 text-sm font-medium uppercase tracking-widest text-neutral-200 hover:text-primary"
                  >
                    {link.label}
                  </Link>
                );
              })}
              <Link
                href="/wishlist"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center border-b border-outline-subtle/50 text-sm font-medium uppercase tracking-widest text-neutral-200 hover:text-primary"
              >
                Wishlist ({wishlistCount})
              </Link>
              <Link
                href="/track-order"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center border-b border-outline-subtle/50 text-sm font-medium uppercase tracking-widest text-neutral-200 hover:text-primary"
              >
                Track Order
              </Link>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
