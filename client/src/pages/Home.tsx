import { Link } from "wouter";
import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";


export default function Home() {
  useDocumentTitle("Home");

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[calc(100vh-64px)] flex items-center justify-center overflow-hidden pt-20 pb-20">
        {/* Background gradient blobs (kept subtle, no animation) */}
        <div className="absolute inset-0 -z-10 opacity-30">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/20 rounded-full mix-blend-multiply filter blur-3xl"></div>
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-chart-5/20 rounded-full mix-blend-multiply filter blur-3xl"></div>
          <div className="absolute -bottom-8 left-1/2 w-96 h-96 bg-chart-4/20 rounded-full mix-blend-multiply filter blur-3xl"></div>
        </div>

        <div className="container max-w-4xl mx-auto px-4 animate-fade-in">
          {/* STACK LAYOUT */}
          <div className="flex flex-col items-center gap-12 text-center">
            {/* Profile Image */}
            <div className="relative w-64 h-64 md:w-80 md:h-80 animate-slide-up">
              {/* Clean outer glow */}
              <div className="absolute inset-0 rounded-full shadow-[0_0_40px_-10px_var(--accent)]"></div>
              {/* Profile Image */}
              <div className="absolute inset-0 rounded-full overflow-hidden group">
                <img
                  src="/profile.jpg"
                  alt="Mubashir Rasool"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 group-hover:rotate-1"
                />
              </div>

              {/* Inner subtle shadow */}
              <div className="absolute inset-0 rounded-full shadow-inner"></div>
            </div>

            {/* TEXT CONTENT */}
            <div className="animate-slide-up" style={{ animationDelay: "0.2s" }}>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                <span className="gradient-text">Mubashir Rasool</span>
                <br />
                <span className="text-foreground">Data Science & ML Enthusiast</span>
              </h1>

              <p className="text-lg md:text-xl text-foreground/70 mb-8 font-light max-w-2xl mx-auto">
                Transforming data into insights | Building intelligent solutions | Problem Solver
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <Button asChild size="lg" className="gap-2 hover:scale-105 transition-transform duration-300">
                  <Link href="/projects">
                    View My Work
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </Button>

                <Button asChild size="lg" variant="outline" className="gap-2 hover:scale-105 transition-transform duration-300">
                  <a href="/resume.pdf" download="Mubashir-Rasool-Resume.pdf">
                    <Download className="w-5 h-5" />
                    Download Resume
                  </a>
                </Button>
              </div>

              {/* Social Links */}
              <div className="flex justify-center gap-4">
                <a
                  href="https://github.com/mubasher136"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-card hover:bg-accent hover:text-accent-foreground transition-all duration-300 shadow-soft hover:shadow-lg hover:scale-110"
                  aria-label="GitHub"
                >
                  <Github className="w-6 h-6" />
                </a>
                <a
                  href="https://www.linkedin.com/in/mubashir-rasool-b39971324/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-card hover:bg-accent hover:text-accent-foreground transition-all duration-300 shadow-soft hover:shadow-lg hover:scale-110"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-6 h-6" />
                </a>
                <a
                  href="mailto:mubasher1319@gmail.com"
                  className="p-3 rounded-full bg-card hover:bg-accent hover:text-accent-foreground transition-all duration-300 shadow-soft hover:shadow-lg hover:scale-110"
                  aria-label="Email"
                >
                  <Mail className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scroll indicator */}
      <div className="flex justify-center pb-8 animate-bounce">
        <svg
          className="w-6 h-6 text-foreground/50"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>

      {/* Quick stats section */}
      <section className="py-20 bg-card/50">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { number: "5+", label: "Projects Completed" },
              { number: "7+", label: "Technologies Mastered" },
              { number: "100%", label: "Passion for Learning" },
            ].map((stat, index) => (
              <div
                key={index}
                className="text-center animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h3 className="text-4xl font-bold gradient-text mb-2 hover:scale-110 transition-transform duration-300">
                  {stat.number}
                </h3>
                <p className="text-foreground/70">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}