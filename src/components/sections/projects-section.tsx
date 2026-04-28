import { projects } from "@/data/portfolio";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function ProjectsSection() {
  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-16 md:mb-24">
          Projects
        </h2>

        <div className="flex flex-col gap-24 md:gap-32 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <div key={project.id} className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12 lg:gap-16`}>
              <div className="w-full lg:w-3/5 rounded-3xl overflow-hidden bg-muted border group relative">
                {project.imageUrl ? (
                  <img 
                    src={project.imageUrl} 
                    alt={project.title} 
                    className="object-cover w-full h-[300px] sm:h-[400px] md:h-[500px] transition-transform hover:scale-105 duration-700 ease-in-out"
                  />
                ) : (
                  <div className="w-full h-[300px] sm:h-[400px] md:h-[500px] bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center">
                    <span className="text-muted-foreground/50 font-black tracking-widest uppercase text-3xl">{project.title}</span>
                  </div>
                )}
                
                {/* Overlay Links on Image Hover (Optional, but looks clean) */}
                <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  {project.demoUrl && (
                    <Button size="lg" className="rounded-full font-bold" asChild>
                      <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                        Visit Site
                      </a>
                    </Button>
                  )}
                  {project.githubUrl && (
                    <Button variant="outline" size="lg" className="rounded-full font-bold border-2" asChild>
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        View Code
                      </a>
                    </Button>
                  )}
                </div>
              </div>
              
              <div className="w-full lg:w-2/5 flex flex-col items-start">
                <h3 className="text-3xl md:text-4xl font-bold mb-6 tracking-tight">{project.title}</h3>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.techStack.map((tech) => (
                    <Badge key={tech} variant="secondary" className="px-3 py-1 text-sm bg-muted/50">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
