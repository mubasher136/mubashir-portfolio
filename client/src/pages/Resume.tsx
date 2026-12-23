import { Download, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import PageHero from "@/components/PageHero";

export default function Resume() {
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/resume.pdf";
    link.download = "resume.pdf";
    link.click();
  };

  return (
    <div className="min-h-screen pt-20 pb-20">
      <PageHero
        title="Resume"
        description="Download my resume or view my professional experience and qualifications below."
      />


      {/* Main content */}
      <section className="py-20">
        <div className="container max-w-4xl">
          {/* Download section */}
          <div className="mb-16 p-8 bg-accent/10 rounded-xl border border-accent/30">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="p-4 bg-white dark:bg-card rounded-lg shadow-soft">
                  <FileText className="w-8 h-8 text-accent" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">My Resume</h3>
                  <p className="text-foreground/60">PDF Format • Last Updated: 2026</p>
                </div>
              </div>
              <Button asChild size="lg" className="gap-2 whitespace-nowrap">
                <a href="/resume.pdf" download="Mubashir-Rasool-Resume.pdf">
                  <Download className="w-5 h-5" />
                  Download PDF
                </a>
              </Button>
            </div>
          </div>

          {/* Education section */}
          <div className="mb-16">
            <h2 className="text-4xl font-bold mb-12">Education</h2>
            <div className="space-y-6">
              <div className="p-8 bg-card rounded-xl shadow-soft border-l-4 border-accent">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold">Bachelor of Computer Applications </h3>
                    <p className="text-foreground/70"> Kashmir University </p>
                  </div>
                  <span className="text-sm text-foreground/60 mt-2 sm:mt-0">
                    2024 - Present
                  </span>
                </div>
                <p className="text-foreground/70">GPA: 8.27/10.0 |</p>
              </div>
            </div>
          </div>

          {/* Skills summary */}
          <div>
            <h2 className="text-4xl font-bold mb-12">Key Skills</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold mb-4">Technical Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Python",
                    "c++",
                    "FastAPI",
                    "Docker",
                    "langchain",
                    "SQL",
                    "Machine Learning",
                    "Deep Learning",
                    "TensorFlow",
                    "PyTorch",
                    "Scikit-learn",
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 bg-accent/10 text-foreground rounded-lg font-medium text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4">Soft Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Problem Solving",
                    "Communication",
                    "Teamwork",
                    "Critical Thinking",
                    "Data Analysis",
                    "Project Management",
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 bg-muted text-foreground rounded-lg font-medium text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
