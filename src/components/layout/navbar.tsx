import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, Moon, Sun, X } from "lucide-react";

export function Navbar() {
	const [isScrolled, setIsScrolled] = useState(false);
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
	const [theme, setTheme] = useState<"dark" | "light">("dark");

	useEffect(() => {
		// Set initial theme
		const root = window.document.documentElement;
		root.classList.add("dark");

		const handleScroll = () => {
			setIsScrolled(window.scrollY > 20);
		};
		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	const toggleTheme = () => {
		const root = window.document.documentElement;
		if (theme === "dark") {
			root.classList.remove("dark");
			setTheme("light");
		} else {
			root.classList.add("dark");
			setTheme("dark");
		}
	};

	const navLinks = [
		{ name: "Specialties", href: "#specialties" },
		{ name: "Skills", href: "#skills" },
		{ name: "Tech Stacks", href: "#tech-stacks" },
		{ name: "Projects", href: "#projects" },
		{ name: "UI & UX Designs", href: "#ui-ux-designs" },
		{ name: "Contact", href: "#contact" },
	];

	const scrollToSection = (href: string) => {
		setIsMobileMenuOpen(false);
		const element = document.querySelector(href);
		if (element) {
			element.scrollIntoView({ behavior: "smooth" });
		}
	};

	return (
		<header className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${isScrolled ? "bg-background/80 backdrop-blur-md border-border" : "bg-background/0 border-transparent"}`}>
			<div className="container mx-auto px-4 h-16 flex items-center justify-between">
				<div className="font-extrabold text-xl tracking-tight">
					<a
						href="/"
						onClick={(e) => {
							e.preventDefault();
							window.scrollTo({ top: 0, behavior: "smooth" });
						}}
					>
						fil<span className="text-primary">ham</span>
					</a>
				</div>

				{/* Desktop Navigation */}
				<nav className="hidden md:flex items-center gap-6">
					{navLinks.map((link) => (
						<button type="button" key={link.name} onClick={() => scrollToSection(link.href)} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
							{link.name}
						</button>
					))}
					<Button variant="ghost" size="icon" onClick={toggleTheme} className="ml-2">
						{theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
						<span className="sr-only">Toggle theme</span>
					</Button>
				</nav>

				{/* Mobile Navigation Toggle */}
				<div className="flex items-center gap-2 md:hidden">
					<Button variant="ghost" size="icon" onClick={toggleTheme}>
						{theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
					</Button>
					<Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
						{isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
					</Button>
				</div>
			</div>

			{/* Mobile Menu */}
			<div
				className={`md:hidden absolute w-full bg-background border-b border-border shadow-lg overflow-hidden transition-all duration-300 ease-in-out ${
					isMobileMenuOpen ? "max-h-[800px] opacity-100" : "max-h-0 opacity-0 border-transparent"
				}`}
			>
				<nav className="flex flex-col gap-4 pt-4 pb-6 px-4">
					{navLinks.map((link) => (
						<button type="button" key={link.name} onClick={() => scrollToSection(link.href)} className="text-left text-lg font-medium text-foreground py-3 border-b border-border/30 hover:text-primary transition-colors">
							{link.name}
						</button>
					))}
				</nav>
			</div>
		</header>
	);
}
