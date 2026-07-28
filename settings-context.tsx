import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import FeaturedProducts from "@/components/FeaturedProducts";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactSection from "@/components/ContactSection";
import CategoriesSection from "@/components/CategoriesSection";

async function getData() {
  const [sectionsRes, productsRes, categoriesRes] = await Promise.all([
    fetch(`${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/api/sections`, { cache: "no-store" }),
    fetch(`${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/api/products?featured=true`, { cache: "no-store" }),
    fetch(`${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/api/categories`, { cache: "no-store" }),
  ]);

  const sections = await sectionsRes.json();
  const featuredProducts = await productsRes.json();
  const categories = await categoriesRes.json();

  return { sections, featuredProducts, categories };
}

export default async function HomePage() {
  const { sections, featuredProducts, categories } = await getData();

  const hero = sections.find((s: any) => s.type === "hero" && s.active) || null;
  const about = sections.find((s: any) => s.type === "about" && s.active) || null;
  const testimonials = sections.find((s: any) => s.type === "testimonials" && s.active) || null;
  const contact = sections.find((s: any) => s.type === "contact" && s.active) || null;

  return (
    <main className="min-h-screen">
      <Header />
      {hero && <HeroSection data={hero} />}
      <CategoriesSection categories={categories} />
      {about && <AboutSection data={about} />}
      <FeaturedProducts products={featuredProducts} />
      {testimonials && <TestimonialsSection data={testimonials} />}
      {contact && <ContactSection data={contact} />}
      <Footer />
    </main>
  );
}
