import { Button } from "../features/button";
import profilePic from "../assets/profile.png";

export function Hero() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-24 text-center">
      <img
        src={profilePic}
        alt="Jennilyn daguil"
        className="w-32 h-32 rounded-full object-cover mx-auto mb-6 border-4 border-white shadow-md"
      />
      <h1 className="text-5xl font-bold mb-4">Hi, I'm Jennilyn Daguil</h1>
      <p className="text-lg text-gray-600 mb-8 max-w-xl mx-auto">
        A full-stack web developer building responsive, user-friendly applications.
      </p>
      <div className="flex items-center justify-center gap-4">
        <Button onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>
          Get in Touch
        </Button>
        <Button variant="outline" onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}>
          Learn More
        </Button>
      </div>
    </section>
  );
}