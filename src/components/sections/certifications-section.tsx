import { certifications } from "@/data/portfolio";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Award, Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function CertificationsSection() {
  if (!certifications || certifications.length === 0) return null;

  return (
    <section id="certifications" className="py-24">
      <div className="container mx-auto px-4">
        <h2 className="scroll-m-20 border-b pb-4 text-3xl font-semibold tracking-tight transition-colors first:mt-0 mb-12 text-center">
          Certifications
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {certifications.map((cert) => (
            <Card key={cert.id} className="group hover:border-primary/50 transition-colors">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start gap-4">
                  <div className="p-2 bg-primary/10 rounded-lg text-primary shrink-0">
                    <Award className="w-6 h-6" />
                  </div>
                  {cert.url && (
                    <a 
                      href={cert.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-primary hover:underline underline-offset-4"
                    >
                      View Credential
                    </a>
                  )}
                </div>
                <CardTitle className="mt-4 text-xl leading-tight">{cert.name}</CardTitle>
                <CardDescription className="text-base text-foreground/80 font-medium pt-1">
                  {cert.issuer}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Badge variant="outline" className="flex w-fit items-center gap-1.5 text-muted-foreground bg-muted/50">
                  <Calendar className="w-3.5 h-3.5" />
                  {cert.date}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
