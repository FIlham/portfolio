import { skills } from "@/data/portfolio";
import { Layers, Server, Wrench } from "lucide-react";

export function SkillsSection() {
  const getIconForCategory = (categoryName: string) => {
    const lower = categoryName.toLowerCase();
    if (lower.includes("front")) return <Layers className="w-12 h-12 md:w-16 md:h-16 text-primary stroke-[1.5]" />;
    if (lower.includes("back")) return <Server className="w-12 h-12 md:w-16 md:h-16 text-primary stroke-[1.5]" />;
    return <Wrench className="w-12 h-12 md:w-16 md:h-16 text-primary stroke-[1.5]" />;
  };

  return (
    <section id="skills" className="py-24 md:py-32 bg-muted/10">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-16 md:mb-24">
          Skills
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 md:gap-16 max-w-6xl mx-auto">
          {skills.map((categoryGroup) => (
            <div key={categoryGroup.category} className="flex flex-col items-center text-center group">
              <div className="mb-6 p-4 rounded-2xl group-hover:scale-110 transition-transform duration-500">
                {getIconForCategory(categoryGroup.category)}
              </div>
              <h3 className="text-2xl font-bold tracking-tight mb-4">{categoryGroup.category}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {categoryGroup.skills.map(s => s.name).join(", ")}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
