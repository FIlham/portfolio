import { techStack, socialLinks } from "@/data/portfolio";
import { GithubIcon, LinkedInIcon, TwitterIcon, InstagramIcon } from "@/components/icons/social-icons";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

export function TechStackSection() {
	const getSocialIcon = (platform: string) => {
		switch (platform.toLowerCase()) {
			case "github":
				return <GithubIcon className="w-5 h-5" />;
			case "linkedin":
				return <LinkedInIcon className="w-5 h-5" />;
			case "twitter":
				return <TwitterIcon className="w-5 h-5" />;
			case "instagram":
				return <InstagramIcon className="w-5 h-5" />;
			default:
				return null;
		}
	};

	return (
		<section id="tech-stacks" className="py-24 md:py-32">
			<div className="container mx-auto px-4">
				<h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-16 md:mb-24 text-center">Tech Stacks & Socials</h2>

				<TooltipProvider delayDuration={100}>
					<div className="flex flex-col gap-16 max-w-5xl mx-auto">
						{/* Tech Stack Badges */}
						<div className="flex flex-col gap-8 items-center">
							{techStack.map((categoryGroup) => (
								<div key={categoryGroup.category} className="flex flex-col items-center w-full">
									<h3 className="text-sm font-bold tracking-widest uppercase mb-6 text-muted-foreground">{categoryGroup.category}</h3>
									<div className="flex flex-wrap justify-center gap-3 md:gap-4">
										{categoryGroup.items.map((item) => (
											<Tooltip key={item.name}>
												<TooltipTrigger asChild>
													<div className="flex items-center gap-3 px-4 py-2.5 rounded-md bg-zinc-900/50 dark:bg-zinc-900 border border-border/50 hover:border-primary/50 transition-colors cursor-default select-none shadow-sm group">
														{/* We don't have custom icons for every tech, so we just show the name. 
                                To match the Github badge exactly, we can just use a stylized dot or keep it clean. */}
														<div className="w-2 h-2 rounded-full bg-primary/50 group-hover:bg-primary transition-colors" />
														<span className="font-bold text-sm tracking-wider uppercase text-zinc-300 group-hover:text-white transition-colors">{item.name}</span>
													</div>
												</TooltipTrigger>
												<TooltipContent side="bottom" className="text-sm max-w-xs text-center">
													<p>{item.description}</p>
												</TooltipContent>
											</Tooltip>
										))}
									</div>
								</div>
							))}
						</div>

						{/* Social Media Badges */}
						<div className="flex flex-col items-center pt-8 border-t border-border/30">
							<h3 className="text-sm font-bold tracking-widest uppercase mb-6 text-muted-foreground">Connect With Me</h3>
							<div className="flex flex-wrap justify-center gap-3 md:gap-4">
								{socialLinks.map((link) => (
									<a
										key={link.platform}
										href={link.url}
										target="_blank"
										rel="noopener noreferrer"
										className="flex items-center gap-3 px-4 py-2.5 rounded-md bg-zinc-900/50 dark:bg-zinc-900 border border-border/50 hover:border-primary transition-colors shadow-sm group"
									>
										<div className="text-zinc-400 group-hover:text-primary transition-colors">{getSocialIcon(link.platform)}</div>
										<span className="font-bold text-sm tracking-wider uppercase text-zinc-300 group-hover:text-white transition-colors">{link.platform}</span>
									</a>
								))}
							</div>
						</div>
					</div>
				</TooltipProvider>
			</div>
		</section>
	);
}
