export interface Project {
	id: string;
	title: string;
	description: string;
	techStack: string[];
	demoUrl?: string;
	githubUrl?: string;
	imageUrl?: string;
}

export interface OtherWorks {
	id: string;
	title: string;
	category: string;
	imageUrl: string;
	isPdf?: boolean;
}

export interface Skill {
	name: string;
	icon?: string;
}

export interface SkillCategory {
	category: string;
	skills: Skill[];
}

export interface Certification {
	id: string;
	name: string;
	issuer: string;
	date: string;
	url?: string;
}

export interface TechItem {
	name: string;
	description: string;
}

export interface TechCategory {
	category: string;
	items: TechItem[];
}

export interface SocialLink {
	platform: string;
	url: string;
	username: string;
}

export const personalInfo = {
	name: "F. Ilham",
	title: "Web Developer & UI/UX Designer",
	bio: "An expert in web development and UI/UX design. With 5 years of experience and a wealth of achievements and skills.",
	avatar: "/me.jpg",
};

export const skills: SkillCategory[] = [
	{
		category: "Frontend",
		skills: [{ name: "React" }, { name: "TypeScript" }, { name: "Tailwind CSS" }, { name: "Next.js" }, { name: "Bootstrap" }],
	},
	{
		category: "Backend",
		skills: [{ name: "Node.js" }, { name: "Express" }, { name: "PostgreSQL" }, { name: "MongoDB" }, { name: "Hono" }, { name: "Elysia" }, { name: "Bun" }, { name: "Drizzle" }, { name: "Laravel" }],
	},
	{
		category: "Tools & Others",
		skills: [{ name: "Git" }, { name: "Canva" }, { name: "Photoshop" }, { name: "Microsoft Office" }, { name: "Figma" }, { name: "Vercel" }],
	},
];

export const techStack: TechCategory[] = [
	{
		category: "Languages",
		items: [
			{ name: "TypeScript", description: "Typed JavaScript" },
			{ name: "JavaScript", description: "Core web language" },
			{ name: "PHP", description: "Server-side scripting language" },
		],
	},
	{
		category: "Frameworks & Libraries",
		items: [
			{ name: "React", description: "UI library" },
			{ name: "Next.js", description: "React framework" },
			{ name: "TailwindCSS", description: "Utility-first CSS" },
			{ name: "Shadcn/ui", description: "UI components" },
			{ name: "Express", description: "Node.js framework" },
			{ name: "Hono", description: "Edge framework" },
			{ name: "Elysia", description: "Bun framework" },
			{ name: "Bun", description: "JavaScript runtime" },
			{ name: "Drizzle", description: "ORM" },
			{ name: "Node.js", description: "JavaScript runtime" },
			{ name: "Laravel", description: "PHP Framework" },
		],
	},
];

export const certifications: Certification[] = [
	{
		id: "cert-1",
		name: "AWS Certified Developer - Associate",
		issuer: "Amazon Web Services",
		date: "August 2023",
	},
	{
		id: "cert-2",
		name: "Meta Front-End Developer Professional Certificate",
		issuer: "Coursera",
		date: "March 2023",
	},
];

export const projects: Project[] = [
	{
		id: "proj-321",
		title: "Laraventry- Sistem Manajemen Inventori Laravel",
		description: "Sistem manajemen inventori berbasis web yang dibangun dengan Laravel 13. Dirancang untuk mengelola produk, stok, gudang, supplier, dan kategori dalam satu platform yang aman dan mudah digunakan.",
		techStack: ["Laravel", "Bootstrap", "MySQL"],
		demoUrl: "https://github.com/FIlham/laraventry",
		githubUrl: "https://github.com/filham/laraventry",
		imageUrl: "/laraventry.png",
	},
	{
		id: "proj-1",
		title: "Ngembal - Social-media-like web app",
		description:
			"A modern thread-like social web application built for portfolio showcase and programming fun. Ngembal is a full-stack application inspired by platforms like Twitter/X, featuring thread creation, interactions, and user profiles.",
		techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Drizzle", "PostgreSQL", "Google Auth", "Cloudinary"],
		demoUrl: "https://ngembal.filham.my.id/",
		githubUrl: "https://github.com/filham/ngembal",
		imageUrl: "/ngembal.png",
	},
	{
		id: "proj-2",
		title: "LinkVault - One link for everything you create",
		description:
			'LinkVault is a modern, full-stack, "link-in-bio" platform designed to help content creators consolidate their online presence. Built with an elite tech stack focused on type-safety, performance, and developer experience.',
		techStack: ["React", "Tailwind CSS", "Framer Motion", "Hono", "PostgreSQL"],
		demoUrl: "https://linkvault.filham.my.id/",
		githubUrl: "https://github.com/filham/linkvault",
		imageUrl: "/linkvault.png",
	},
	{
		id: "proj-3",
		title: "Corvalt Landing Page",
		description: "A responsive landing page for Corvalt.",
		techStack: ["React", "Typescript", "Vercel"],
		demoUrl: "https://corvalt-landing-page.vercel.app",
		githubUrl: "https://github.com/filham/corvalt-landing-page",
		imageUrl: "/corvalt.png",
	},
	{
		id: "proj-4",
		title: "Shoefix Landing Page",
		description: "A responsive landing page for Shoefix.",
		techStack: ["React", "Typescript", "Vercel"],
		demoUrl: "https://shoefix-landing-page.vercel.app",
		githubUrl: "https://github.com/filham/shoefix-landing-page",
		imageUrl: "/shoefix.png",
	},
];

export const socialLinks: SocialLink[] = [
	{ platform: "GitHub", url: "https://github.com/filham", username: "filham" },
	{ platform: "Instagram", url: "https://instagram.com/filham._", username: "@filham" },
];

export const otherWorks: OtherWorks[] = [];

export const contactEmail = "fahmiilham281207@gmail.com";
