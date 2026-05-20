import { ShieldCheck, Timer, Droplets } from "lucide-react";

export function Features() {
  const features = [
    {
      name: "15-Minute Application",
      description: "Simply spray on and wipe off. Engineered for effortless application without the agonizing cure times of traditional coatings.",
      icon: Timer,
    },
    {
      name: "Extreme Hydrophobics",
      description: "Advanced SiO2 polymers create immense surface tension. Watch water bead and sheet off instantly, carrying dirt away with it.",
      icon: Droplets,
    },
    {
      name: "6-Month Protection",
      description: "A durable ceramic shield against UV rays, bird droppings, and road salt. Professional grade durability in a bottle.",
      icon: ShieldCheck,
    },
  ];

  return (
    <section id="features" className="bg-background py-24 sm:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-bold leading-7 text-zinc-900 dark:text-zinc-50 uppercase tracking-widest">
            Professional Chemistry
          </h2>
          <p className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Detailing made effortless.
          </p>
          <p className="mt-6 text-lg leading-8 text-zinc-500 dark:text-zinc-400">
            We synthesized the most durable ceramic polymers into an easy-to-use spray formulation, saving you hours of labor while delivering a flawless showroom finish.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
            {features.map((feature) => (
              <div key={feature.name} className="flex flex-col">
                <dt className="flex items-center gap-x-3 text-base font-bold leading-7 text-foreground uppercase tracking-wider">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-zinc-100 dark:bg-zinc-900 shadow-sm border border-zinc-200 dark:border-zinc-800">
                    <feature.icon className="h-6 w-6 text-zinc-900 dark:text-zinc-50" aria-hidden="true" />
                  </div>
                  {feature.name}
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-zinc-500 dark:text-zinc-400">
                  <p className="flex-auto">{feature.description}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
