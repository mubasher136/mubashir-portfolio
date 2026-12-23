import { PROFILE, socialLinks } from "@/lib/profile";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card/50 py-10">
      <div className="container flex flex-col items-center justify-between gap-6 md:flex-row">
        <p className="text-foreground/70">
          &copy; {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
        </p>
        <div className="flex gap-6">
          {socialLinks.map(({ icon: Icon, label, url }) => (
            <a
              key={label}
              href={url}
              target={url.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={label}
              className="text-foreground/60 hover:text-accent smooth-transition"
            >
              <Icon className="w-5 h-5" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}