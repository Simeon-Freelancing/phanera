import { About } from "@/components/homepage/about";
import { Hero } from "@/components/homepage/hero";
import { News } from "@/components/homepage/news";
import { Thesis } from "@/components/homepage/thesis";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <About />
      <Thesis />
      <News />
    </main>
  );
}
