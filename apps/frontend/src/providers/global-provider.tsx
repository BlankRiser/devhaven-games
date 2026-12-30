"use client";

import {
  ArrowLeftIcon,
  CaretDownIcon,
  CheckIcon,
  GameControllerIcon,
  GithubLogoIcon,
  SquaresFourIcon,
  UsersThreeIcon,
} from "@phosphor-icons/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ThemeProvider } from "next-themes";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ThemeSwitcher } from "@/components/ui/theme-switcher";
import { TooltipProvider } from "@/components/ui/tooltip";
import { siteMetadata } from "@/config/site-metadata";
import { MobileBanner } from "@/features/common/mobile-banner";
import { GAMES_LIST, getVisibleGames } from "@/features/games-list";
import { cn } from "@/lib/utils";
import type { GameItem } from "@/features/games-list";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      refetchInterval: false,
    },
  },
});

export const GlobalProvider = ({
  children,
}: {
  readonly children: React.ReactNode;
}) => {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
      storageKey="theme"
    >
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <div className="bg-background flex min-h-svh w-full flex-col">
            <AppHeader />
            <MobileBanner />
            <div className="bg-background flex min-h-0 flex-1 flex-col">
              {children}
            </div>
          </div>
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
};

const AppHeader = () => {
  const { slug } = useParams<{ slug?: string }>();
  const activeGame =
    slug === undefined
      ? undefined
      : GAMES_LIST.find((item) => item.slug === slug);

  return (
    <header className="border-border bg-background sticky top-0 z-30 flex h-14 shrink-0 items-center border-b">
      <div
        className={cn(
          "flex w-full min-w-0 items-center justify-between gap-4 px-4",
          activeGame === undefined
            ? "mx-auto max-w-7xl sm:px-6 md:px-8"
            : "sm:px-5"
        )}
      >
        <HeaderLeft activeGame={activeGame} />
        <div className="flex shrink-0 items-center gap-2">
          {activeGame === undefined ? (
            <a
              href={siteMetadata.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="DevHaven Games on GitHub"
              className={buttonVariants({
                variant: "outline",
                size: "icon-sm",
                className: "border-border bg-card",
              })}
            >
              <GithubLogoIcon className="size-4" />
            </a>
          ) : (
            <GameSwitcherMenu activeSlug={activeGame.slug} />
          )}
          <ThemeSwitcher />
        </div>
      </div>
    </header>
  );
};

const HeaderLeft = ({
  activeGame,
}: {
  readonly activeGame: GameItem | undefined;
}) => {
  if (activeGame === undefined) {
    return (
      <Link
        href="/"
        className="flex min-w-0 items-center gap-2.5 transition-opacity hover:opacity-80"
      >
        <span className="bg-primary text-primary-foreground flex size-7 shrink-0 items-center justify-center">
          <GameControllerIcon className="size-4" weight="fill" />
        </span>
        <span className="font-heading truncate text-xl leading-none font-semibold tracking-[-0.02em] uppercase">
          {siteMetadata.name}
        </span>
      </Link>
    );
  }

  return (
    <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
      <Link
        href="/"
        className="text-muted-foreground hover:text-foreground inline-flex shrink-0 items-center gap-1.5 text-xs leading-none tracking-wider uppercase transition-colors"
      >
        <ArrowLeftIcon className="size-3.5" />
        <span className="hidden sm:inline">Games</span>
      </Link>
      <span
        aria-hidden="true"
        className="text-muted-foreground/50 text-xs select-none"
      >
        /
      </span>
      <span className="font-heading truncate text-xl leading-none font-medium tracking-[-0.02em] uppercase sm:text-2xl">
        {activeGame.label}
      </span>
      <span className="border-border bg-secondary/60 text-muted-foreground hidden border px-1.5 py-0.5 text-[10px] leading-none tracking-widest uppercase md:inline-flex">
        {activeGame.categoryLabel}
      </span>
      {activeGame.supportsMultiplayer === true ? (
        <span className="border-live-border bg-live/10 text-live inline-flex shrink-0 items-center gap-1 border px-1.5 py-0.5 text-[10px] leading-none font-medium tracking-widest uppercase">
          <UsersThreeIcon className="size-3" weight="fill" aria-hidden="true" />
          <span className="hidden sm:inline">Online</span>
          <span className="sr-only sm:hidden">Multiplayer Supported</span>
        </span>
      ) : null}
    </div>
  );
};

const GameSwitcherMenu = ({ activeSlug }: { readonly activeSlug: string }) => {
  const router = useRouter();
  const visibleGames = getVisibleGames();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="outline"
            size="sm"
            className="border-border bg-card h-9 gap-1.5 px-3"
          >
            <SquaresFourIcon className="size-3.5" />
            <span className="hidden sm:inline">Switch Game</span>
            <CaretDownIcon className="text-muted-foreground size-3" />
          </Button>
        }
      />
      <DropdownMenuContent align="end" className="min-w-52">
        <DropdownMenuItem
          onClick={() => {
            router.push("/");
          }}
        >
          <SquaresFourIcon className="size-3.5" />
          <span>All Games</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuLabel>Library</DropdownMenuLabel>
          {visibleGames.map((game) => {
            const isActive = game.slug === activeSlug;
            return (
              <DropdownMenuItem
                key={game.slug}
                onClick={() => {
                  router.push(game.url);
                }}
                className={cn(isActive && "bg-secondary/70")}
              >
                <span className="flex-1 truncate">{game.label}</span>
                {game.supportsMultiplayer === true ? (
                  <UsersThreeIcon
                    className="text-live size-3.5 shrink-0"
                    weight="fill"
                    aria-hidden="true"
                  />
                ) : null}
                {isActive ? (
                  <CheckIcon className="size-3.5 shrink-0" aria-hidden="true" />
                ) : null}
              </DropdownMenuItem>
            );
          })}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
