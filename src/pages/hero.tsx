import { Button } from "../features/button";
import profilePic from "../assets/profile.png";

export function Hero() {
  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
      <div className="flex flex-col md:flex-row items-center gap-6 sm:gap-10 text-center md:text-left">
        <img
          src={profilePic}
          alt="Jennilyn Daguil"
          className="w-28 h-28 sm:w-40 sm:h-40 rounded-full object-cover border-4 border-white shadow-md flex-shrink-0"
        />
        <div>
          <h1 className="text-3xl sm:text-5xl font-bold mb-4">Hi, I'm Jennilyn Daguil</h1>
          <p className="text-base sm:text-lg text-gray-600 mb-8 max-w-xl">
            A full-stack web developer building responsive, user-friendly applications.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
            <Button className="w-full sm:w-auto" onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>
              Get in Touch
            </Button>
            <Button variant="outline" className="w-full sm:w-auto" onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}>
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}