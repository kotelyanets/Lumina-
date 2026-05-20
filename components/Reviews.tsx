import { Star } from "lucide-react";

export function Reviews() {
  const reviews = [
    {
      id: 1,
      author: "Marcus T.",
      car: "2014 Toyota Auris",
      content: "Brought the gloss back to my 2014 Auris instantly. The water just flies off. Best 15 minutes I've spent on my car.",
      rating: 5,
    },
    {
      id: 2,
      author: "Sarah J.",
      car: "2021 BMW M3",
      content: "I was skeptical about spray ceramics, but this stuff is legitimate chemistry. Insane depth and reflection on black paint.",
      rating: 5,
    },
    {
      id: 3,
      author: "David L.",
      car: "2018 Vauxhall Astra",
      content: "Used it on my Astra's interior trim too, looks factory new. The microfiber towels in the Pro Kit are genuinely high quality.",
      rating: 5,
    },
  ];

  return (
    <section className="bg-zinc-50 dark:bg-zinc-900/50 py-24 sm:py-32 border-t border-zinc-200 dark:border-zinc-800">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-base font-bold leading-7 text-zinc-900 dark:text-zinc-50 uppercase tracking-widest">
            Enthusiast Approved
          </h2>
          <p className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Trusted by the community.
          </p>
        </div>
        
        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-8 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {reviews.map((review) => (
            <div key={review.id} className="flex flex-col justify-between rounded-2xl bg-white dark:bg-zinc-950 p-8 shadow-sm border border-zinc-200 dark:border-zinc-800">
              <div>
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-amber-500 text-amber-500" />
                  ))}
                </div>
                <div className="text-lg leading-7 text-foreground">
                  "{review.content}"
                </div>
              </div>
              <div className="mt-8 flex items-center gap-x-4 border-t border-zinc-100 dark:border-zinc-800 pt-6">
                <div className="h-10 w-10 rounded-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center font-bold text-zinc-500">
                  {review.author.charAt(0)}
                </div>
                <div className="text-sm leading-6">
                  <p className="font-bold text-foreground">{review.author}</p>
                  <p className="text-zinc-500 dark:text-zinc-400">{review.car}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
