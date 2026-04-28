import { personalInfo } from "@/data/portfolio";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function HeroSection() {
	const scrollTo = (id: string) => {
		const element = document.getElementById(id);
		if (element) {
			element.scrollIntoView({ behavior: "smooth" });
		}
	};

	return (
		<section id="hero" className="min-h-[90vh] flex flex-col justify-center px-4 pt-20">
			<div className="container mx-auto">
				<div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-24">
					{/* Text Content */}
					<div className="flex-1 animate-in fade-in slide-in-from-bottom-8 duration-1000 ease-out flex flex-col items-start text-left">
						<h1 className="text-6xl sm:text-7xl lg:text-8xl font-black uppercase tracking-tighter leading-[0.85] mb-6">
							{personalInfo.name.split(" ")[0]}
							<br />
							{personalInfo.name.split(" ")[1] || "DEV"}'S
							<br />
							PORT
							<span className="inline-block w-4 h-4 md:w-6 md:h-6 bg-primary ml-2 mb-1 lg:mb-2"></span>
						</h1>

						<p className="max-w-xl text-lg sm:text-xl text-muted-foreground mb-8">
							I am a {personalInfo.title}. {personalInfo.bio}
						</p>

						<div className="flex flex-wrap gap-4">
							<Button size="lg" onClick={() => scrollTo("contact")} className="font-bold rounded-none px-8 py-6 text-md uppercase tracking-wider">
								Contact Me
							</Button>
						</div>
					</div>

					{/* Image/Avatar Content */}
					<div className="flex-1 flex justify-center lg:justify-end animate-in fade-in slide-in-from-right-8 duration-1000 delay-200 ease-out w-full max-w-md lg:max-w-lg">
						<Avatar className="h-64 w-64 md:h-80 md:w-80 rounded-none bg-transparent">
							<AvatarImage src={personalInfo.avatar} alt={personalInfo.name} className="object-cover rounded-none grayscale hover:grayscale-0 transition-all duration-500" />
							<AvatarFallback className="text-4xl font-bold bg-transparent text-primary rounded-none border-4 border-primary">{personalInfo.name.charAt(0)}</AvatarFallback>
						</Avatar>
					</div>
				</div>
			</div>
		</section>
	);
}
