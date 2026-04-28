import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/sections/hero-section";
import { AboutSection } from "@/components/sections/about-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { TechStackSection } from "@/components/sections/tech-stack-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { UIUXDesignsSection } from "@/components/sections/ui-ux-designs";
import { ContactSection } from "@/components/sections/contact-section";

function App() {
	return (
		<div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30 selection:text-primary overflow-x-hidden">
			<Navbar />
			<main>
				<HeroSection />
				<AboutSection />
				<SkillsSection />
				<TechStackSection />
				<ProjectsSection />
				<UIUXDesignsSection />
				<ContactSection />
			</main>
			<Footer />
		</div>
	);
}

export default App;
