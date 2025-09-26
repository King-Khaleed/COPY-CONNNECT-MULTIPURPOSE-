import { services } from "@/lib/services";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ServiceCatalog() {
  return (
    <section id="services" className="w-full py-16 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Our Services
          </h2>
          <p className="mt-4 text-muted-foreground md:text-xl/relaxed">
            We offer a wide range of services to cater to your daily needs, all under one roof.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {services.map((service) => (
            <Card key={service.title} className="flex flex-col items-center justify-center text-center p-6 transition-all duration-300 ease-in-out hover:shadow-lg hover:-translate-y-2">
              <CardHeader className="p-0">
                <div className="bg-primary/10 rounded-full p-4 mb-4">
                  <service.icon className="h-8 w-8 text-primary" />
                </div>
              </CardHeader>
              <CardContent className="p-0 flex flex-col items-center">
                <CardTitle className="font-headline text-lg font-semibold">{service.title}</CardTitle>
                <p className="mt-2 text-sm text-muted-foreground">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
