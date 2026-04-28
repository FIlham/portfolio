import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export function ContactSection() {
	return (
		<section id="contact" className="py-24 md:py-32">
			<div className="container mx-auto px-4">
				<div className="flex flex-col lg:flex-row gap-16 lg:gap-24 max-w-6xl mx-auto items-start">
					{/* Form Column */}
					<div className="w-full lg:w-1/2">
						<h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-12">Contact Me</h2>

						<form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
							<div className="space-y-4">
								<Label htmlFor="name" className="text-xl font-bold">
									Name
								</Label>
								<Input id="name" placeholder="Your Name" className="border-0 border-b-2 border-muted-foreground/30 py-6 text-lg focus-visible:ring-0 focus-visible:border-primary shadow-none bg-transparent" />
							</div>

							<div className="space-y-4">
								<Label htmlFor="email" className="text-xl font-bold">
									Email <span className="text-destructive">*</span>
								</Label>
								<Input
									id="email"
									type="email"
									required
									placeholder="your.email@example.com"
									className="border-0 border-b-2 border-muted-foreground/30 py-6 text-lg focus-visible:ring-0 focus-visible:border-primary shadow-none bg-transparent"
								/>
							</div>

							<div className="space-y-4">
								<Label htmlFor="message" className="text-xl font-bold">
									Message <span className="text-destructive">*</span>
								</Label>
								<Textarea
									id="message"
									required
									placeholder="Tell me about your project..."
									className="border-0 border-b-2 border-muted-foreground/30 py-4 text-lg min-h-[150px] resize-y focus-visible:ring-0 focus-visible:border-primary shadow-none bg-transparent"
								/>
							</div>

							<Button type="submit" size="lg" className="rounded-md font-bold px-8 py-6 text-md">
								Send Message
							</Button>
						</form>
					</div>

					{/* Illustration/Image Column */}
					<div className="w-full lg:w-1/2 flex justify-center items-center h-full pt-12 lg:pt-24 hidden md:flex">
						{/* Using a placeholder from Unsplash that fits the vibe. User can replace it later. */}
						<img src="https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&q=80&w=600&h=600" alt="Contact Illustration" className="max-w-md w-full object-contain grayscale opacity-80" />
					</div>
				</div>
			</div>
		</section>
	);
}
