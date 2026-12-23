import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Compass, Home } from "lucide-react";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";


export default function NotFound() {
  useDocumentTitle("Not Found");
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4 py-20">
      <Card className="w-full max-w-lg shadow-soft">
        <CardContent className="pt-8 pb-8 text-center">
          <div className="mb-6 flex justify-center">
            <div className="rounded-full bg-accent/10 p-4">
              <Compass className="h-12 w-12 text-accent" />
            </div>
          </div>

          <h1 className="mb-2 text-4xl font-bold">404</h1>
          <h2 className="mb-4 text-xl font-semibold text-foreground/80">Page Not Found</h2>
          <p className="mb-8 leading-relaxed text-foreground/70">
            Sorry, the page you are looking for doesn't exist.
            <br />
            It may have been moved or deleted.
          </p>

          <Button asChild className="gap-2">
            <Link href="/">
              <Home className="h-4 w-4" />
              Go Home
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}