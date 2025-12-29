import { Instagram, Linkedin, Github } from "lucide-react";

const XIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="h-5 w-5"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

export default function Footer() {
  const socials = [
    {
      name: "Instagram",
      href: "https://instagram.com/chandrak_real",
      icon: Instagram,
      hoverColor: "hover:text-pink-600",
    },
    {
      name: "X (Twitter)",
      href: "https://x.com/kesatria_oren",
      icon: XIcon,
      hoverColor: "hover:text-gray-900",
    },
    {
      name: "LinkedIn",
      href: "https://linkedin.com/in/chandra-kusuma-4107a8298/",
      icon: Linkedin,
      hoverColor: "hover:text-blue-600",
    },
    {
      name: "GitHub",
      href: "https://github.com/bangchand",
      icon: Github,
      hoverColor: "hover:text-gray-900",
    },
  ];

  return (
    <footer className="border-t border-gray-200 bg-gradient-to-b from-white to-gray-50 px-4 py-12">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col items-center gap-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-gray-900">Foodie</h3>
            <p className="mt-2 text-sm text-gray-500">
              Discover delicious recipes from around the world
            </p>
          </div>

          <div className="flex gap-4">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className={`flex h-10 w-10 items-center justify-center rounded-full bg-white text-gray-600 shadow-sm ring-1 ring-black/5 transition hover:scale-110 hover:shadow-md ${social.hoverColor}`}
              >
                <social.icon className="h-5 w-5" />
              </a>
            ))}
          </div>

          <div className="border-t border-gray-200 pt-6 text-center">
            <p className="text-sm text-gray-500">
              &copy; {new Date().getFullYear()} Foodie. Made with <span className="text-red-500 italic">heart</span> for food lovers
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}