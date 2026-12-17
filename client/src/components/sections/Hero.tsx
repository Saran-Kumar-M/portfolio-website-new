import { useEffect, useState } from "react";
import { Download, Send, Linkedin, Github, Instagram } from "lucide-react";
import profilePic from "../../assets/profile-pic.png";
import resume from "../../assets/SaranResume.pdf";

const roles = ["Machine Learning Engineer", "Data Scientist", "Web Developer"];
const skills = ["Python", "TensorFlow", "YOLO", "React", "TypeScript", "Node.js", "Express", "MongoDB", "FastAPI", "Tailwind"];
const socials = [
  ["LinkedIn", "https://www.linkedin.com/in/saran-kumar-m-0874b3234/", Linkedin],
  ["GitHub", "https://github.com/Saran-Kumar-M", Github],
  ["Instagram", "https://www.instagram.com/tony_saran_jr", Instagram],
] as const;

export default function Hero() {
  const [role, setRole] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setRole((r) => (r + 1) % roles.length), 2400);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="profile" className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-24">
      <div className="w-full max-w-6xl mx-auto px-6 flex flex-col-reverse md:flex-row items-center gap-12 flex-1 justify-center">
        <div className="rise flex-1 text-center md:text-left">
          <p className="text-lg text-muted-foreground">Hello, I’m</p>
          <h1 className="name text-6xl sm:text-7xl lg:text-8xl font-extrabold leading-none py-2">Tony Saran</h1>
          <p key={role} className="rise text-2xl md:text-3xl font-medium h-20 sm:h-12">{roles[role]}</p>
          <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-4">
            <button className="rounded-full bg-primary text-primary-foreground px-7 py-3 flex items-center gap-2 transition-transform hover:-translate-y-1"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>
              <Send className="h-4 w-4" /> Contact me
            </button>
            <a href={resume} target="_blank" rel="noreferrer" className="rounded-full border border-border bg-card px-7 py-3 flex items-center gap-2 transition-transform hover:-translate-y-1">
              <Download className="h-4 w-4" /> Download CV
            </a>
          </div>
          <div className="flex justify-center md:justify-start gap-6 mt-8">
            {socials.map(([label, href, Icon]) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="transition-transform hover:-translate-y-1 hover:text-primary">
                <Icon className="h-6 w-6" />
              </a>
            ))}
          </div>
        </div>
        <div className="rise ring-photo w-64 h-64 lg:w-96 lg:h-96 shrink-0">
          <img src={profilePic} alt="Tony Saran" className="relative w-full h-full rounded-full object-cover" />
        </div>
      </div>
      <div className="marquee overflow-hidden border-y border-border py-4 mt-10">
        <div className="marquee-track flex w-max">
          {[...skills, ...skills].map((s, i) => (
            <span key={i} aria-hidden={i >= skills.length} className="px-8 text-lg text-muted-foreground">{s}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
