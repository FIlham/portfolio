import { personalInfo, socialLinks } from "@/data/portfolio";
import { GithubIcon, InstagramIcon, LinkedInIcon, TwitterIcon } from "@/components/icons/social-icons";
import { Button } from "@/components/ui/button";

const IconMap: Record<string, React.FC<React.SVGProps<SVGSVGElement>>> = {
  GitHub: GithubIcon,
  LinkedIn: LinkedInIcon,
  Twitter: TwitterIcon,
  Instagram: InstagramIcon,
};

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-muted/40">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="font-bold text-lg">{personalInfo.name}</span>
            <p className="text-sm text-muted-foreground text-center md:text-left">
              Building accessible and modern web applications.
            </p>
          </div>

          <div className="flex items-center gap-2">
            {socialLinks.map((link) => {
              const Icon = IconMap[link.platform];
              if (!Icon) return null;
              return (
                <Button
                  key={link.platform}
                  variant="ghost"
                  size="icon"
                  asChild
                  className="rounded-full hover:bg-primary/10 hover:text-primary transition-colors"
                >
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit my ${link.platform}`}
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                </Button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© {currentYear} {personalInfo.name}. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with
            <a href="https://vitejs.dev" target="_blank" rel="noopener noreferrer" className="font-medium text-foreground hover:underline">Vite</a>,
            <a href="https://react.dev" target="_blank" rel="noopener noreferrer" className="font-medium text-foreground hover:underline">React</a> &
            <a href="https://ui.shadcn.com" target="_blank" rel="noopener noreferrer" className="font-medium text-foreground hover:underline">Shadcn/ui</a>.
          </p>
        </div>
      </div>
    </footer>
  );
}
