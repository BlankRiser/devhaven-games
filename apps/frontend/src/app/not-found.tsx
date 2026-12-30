import { ArrowLeftIcon } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

// eslint-disable-next-line react/function-component-definition
export default function NotFound() {
  return (
    <div className="grid h-full w-full flex-1 place-items-center p-6">
      <div className="border-border bg-card flex max-w-md flex-col items-center gap-2 border p-8 text-center">
        <span className="text-muted-foreground text-xs leading-4 tracking-widest uppercase">
          404 · Not Found
        </span>
        <h1 className="font-heading mt-1.5 text-5xl leading-none font-medium tracking-[-0.025em] uppercase">
          Game Missing
        </h1>
        <p className="text-muted-foreground mt-2 text-xs leading-5">
          We couldn&apos;t find that page in the DevHaven arcade library.
        </p>
        <div className="mt-3">
          <Link href="/" className={buttonVariants({ variant: "default" })}>
            <ArrowLeftIcon data-icon="inline-start" />
            <span>Back to Games</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
