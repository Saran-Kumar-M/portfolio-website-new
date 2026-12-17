import { Github, Linkedin, Instagram, Mail } from "lucide-react";

const socials = [
  { href: "https://github.com/Saran-Kumar-M", label: "GitHub", Icon: Github },
  { href: "https://www.linkedin.com/in/saran-kumar-m-0874b3234/", label: "LinkedIn", Icon: Linkedin },
  { href: "https://www.instagram.com/tony_saran_jr", label: "Instagram", Icon: Instagram },
  { href: "mailto:tonysaran80@gmail.com", label: "Email", Icon: Mail },
];

const links = ["about", "experience", "projects", "contact"];

export default function Footer() {
  return (
    <footer className="relative border-t border-border bg-background/60 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-6 md:px-16 lg:px-24 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-sm text-muted-foreground text-center md:text-left">
          © {new Date().getFullYear()} Tony Saran. All rights reserved.
        </p>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap justify-center gap-6 text-sm">
            {links.map((id) => (
              <li key={id}>
                <a href={`#${id}`} className="nav-link capitalize">
                  {id}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex gap-4">
          {socials.map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={label}
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Icon className="h-5 w-5" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
