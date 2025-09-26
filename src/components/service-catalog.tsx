import { services } from "@/lib/services";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import ScrollAnimator from "./scroll-animator";
import { Badge } from "@/components/ui/badge";

export default function ServiceCatalog() {
  return (
    <section id="services" className="w-full py-16 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <ScrollAnimator>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
              Our Services
            </h2>
            <p className="mt-4 text-muted-foreground md:text-xl/relaxed">
              We offer a wide range of services to cater to your daily needs, all under one roof.
            </p>
          </div>
        </ScrollAnimator>
        <div id="pricing" className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {services.map((service, index) => (
            <ScrollAnimator key={service.title} className={`[animation-delay:${index * 100}ms]`}>
              <Card className="flex flex-col items-center justify-start text-center p-6 transition-all duration-300 ease-in-out hover:shadow-2xl hover:-translate-y-2 hover:shadow-primary/20 h-full">
                <CardHeader className="p-0">
                  <div className="bg-primary/10 rounded-full p-4 mb-4">
                    <service.icon className="h-8 w-8 text-primary" />
                  </div>
                </CardHeader>
                <CardContent className="p-0 flex flex-col items-center flex-grow">
                  <CardTitle className="font-headline text-lg font-semibold">{service.title}</CardTitle>
                  <p className="mt-2 text-sm text-muted-foreground flex-grow">
                    {service.description}
                  </p>
                  {service.price && (
                    <Badge variant="secondary" className="mt-4">
                      {service.price}
                    </Badge>
                  )}
                </CardContent>
              </Card>
            </ScrollAnimator>
          ))}
        </div>
      </div>
    </section>
  );
}
