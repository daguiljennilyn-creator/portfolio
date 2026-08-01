import { Header } from "../components/header";
import { Footer } from "../components/footer";
import { Hero } from "../pages/hero"; 
import { About } from "./about";
import { Resume } from "./resume";
import { Contact } from "./contact";
export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero/>
        <About />
        <Contact />
        <Resume />
      </main>
      <Footer />
    </>
  );
}