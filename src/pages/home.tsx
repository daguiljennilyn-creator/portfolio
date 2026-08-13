import { Header } from "../components/header";
import { Footer } from "../components/footer";
import { Hero, About, Resume, Contact } from ".";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 via-white to-white">
      <Header />
      <main>
        <Hero />
        <About />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}