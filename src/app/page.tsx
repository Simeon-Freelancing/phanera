import { About } from "@/components/homepage/about";
import { Contact } from "@/components/homepage/contact";
import { Founders } from "@/components/homepage/founders";
import { Hero } from "@/components/homepage/hero";
import { News } from "@/components/homepage/news";
import { Portfolio } from "@/components/homepage/portfolio";
import { Thesis } from "@/components/homepage/thesis";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <About />
      <Thesis />
      <Founders />
      <Portfolio />
      <News />
      <Contact />
    </main>
  );
}
