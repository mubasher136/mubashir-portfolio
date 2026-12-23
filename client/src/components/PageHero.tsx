import type { ReactNode } from "react";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

interface PageHeroProps {
  title: string;
  description: ReactNode;
}

export default function PageHero({ title, description }: PageHeroProps) {
  useDocumentTitle(title);

  return (
    <section className="py-20 bg-gradient-to-br from-accent/10 to-transparent">
      <div className="container max-w-4xl">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">{title}</h1>
        <p className="text-xl text-foreground/70 leading-relaxed">{description}</p>
      </div>
    </section>
  );
}