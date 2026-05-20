import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";

export default function SuccessPage() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full bg-white dark:bg-zinc-900 rounded-3xl shadow-2xl border border-zinc-200 dark:border-zinc-800 p-8 text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-800 mb-6">
          <CheckCircle2 className="h-10 w-10 text-zinc-900 dark:text-zinc-50" />
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white mb-2">
          Order Confirmed
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 mb-8">
          Thank you for choosing Lumina Auto. Your order is being processed and a receipt has been sent to your email.
        </p>
        <Link 
          href="/"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-zinc-900 dark:bg-zinc-50 px-8 py-4 text-sm font-semibold text-white dark:text-zinc-900 shadow-sm hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          Return to Storefront
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
