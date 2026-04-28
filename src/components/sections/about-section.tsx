import { Code2, Globe, Lightbulb } from "lucide-react";

export function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-16 md:mb-24">
          Specialties
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 max-w-6xl mx-auto">
          <div className="flex flex-col items-center text-center group">
            <div className="mb-8 p-6 rounded-2xl bg-muted/30 group-hover:bg-muted transition-colors duration-500">
              <Code2 className="w-16 h-16 md:w-20 md:h-20 text-primary stroke-[1.5]" />
            </div>
            <h3 className="font-bold text-xl md:text-2xl mb-4 tracking-tight">Clean Code</h3>
            <p className="text-muted-foreground leading-relaxed">
              Writing maintainable, scalable, and robust code architectures that power complex enterprise platforms and dynamic creative websites.
            </p>
          </div>

          <div className="flex flex-col items-center text-center group">
            <div className="mb-8 p-6 rounded-2xl bg-muted/30 group-hover:bg-muted transition-colors duration-500">
              <Globe className="w-16 h-16 md:w-20 md:h-20 text-primary stroke-[1.5]" />
            </div>
            <h3 className="font-bold text-xl md:text-2xl mb-4 tracking-tight">Modern Web</h3>
            <p className="text-muted-foreground leading-relaxed">
              Leveraging the latest technologies to build fast, accessible, and highly responsive web applications across all devices.
            </p>
          </div>

          <div className="flex flex-col items-center text-center group">
            <div className="mb-8 p-6 rounded-2xl bg-muted/30 group-hover:bg-muted transition-colors duration-500">
              <Lightbulb className="w-16 h-16 md:w-20 md:h-20 text-primary stroke-[1.5]" />
            </div>
            <h3 className="font-bold text-xl md:text-2xl mb-4 tracking-tight">Creative Solutions</h3>
            <p className="text-muted-foreground leading-relaxed">
              Solving complex UI/UX problems with elegant, user-centric designs that are visually stunning and intuitive to navigate.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
