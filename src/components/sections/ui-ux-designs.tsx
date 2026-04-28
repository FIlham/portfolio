import { otherWorks } from "@/data/portfolio";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

export function UIUXDesignsSection() {
	return (
		<section id="ui-ux-designs" className="py-24 md:py-32 bg-muted/10">
			<div className="container mx-auto px-4 md:px-12 lg:px-24">
				<h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-16 md:mb-24">UI/UX Designs</h2>

				<div className="max-w-6xl mx-auto">
					{otherWorks.length === 0 ? (
						<p className="text-center text-muted-foreground">Still developing... </p>
					) : (
						<Carousel
							opts={{
								align: "start",
								loop: true,
							}}
							className="w-full"
						>
							<CarouselContent className="-ml-2 md:-ml-4">
								{otherWorks.map((project) => (
									<CarouselItem key={project.id} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
										<div className="p-1 h-full">
											<div className="group flex flex-col items-center h-full">
												<div className="w-full aspect-[4/3] overflow-hidden rounded-2xl bg-muted border shadow-sm">
													<img src={project.imageUrl} alt={project.title} className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105" />
												</div>
												<h3 className="mt-6 text-xl font-bold tracking-tight text-center">{project.title}</h3>
												<p className="text-muted-foreground mt-2 text-sm">{project.category}</p>
											</div>
										</div>
									</CarouselItem>
								))}
							</CarouselContent>
							<div className="hidden md:block">
								<CarouselPrevious className="-left-12" />
								<CarouselNext className="-right-12" />
							</div>
						</Carousel>
					)}
				</div>
			</div>
		</section>
	);
}
