"use client";

import {
  ArrowRightIcon,
  CardsIcon,
  CheckerboardIcon,
  ClockCounterClockwiseIcon,
  GameControllerIcon,
  JoystickIcon,
  MagnifyingGlassIcon,
  PuzzlePieceIcon,
  ShuffleIcon,
  UsersIcon,
  UsersThreeIcon,
  XIcon,
} from "@phosphor-icons/react";
import { matchSorter } from "match-sorter";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { siteMetadata } from "@/config/site-metadata";
import { GameArtwork } from "@/features/common/game-artwork";
import {
  getRecentGameSlugsSnapshot,
  getServerRecentGameSlugsSnapshot,
  subscribeRecentGames,
} from "@/features/common/recent-games";
import { GAME_CATEGORIES, getVisibleGames } from "@/features/games-list";
import { cn } from "@/lib/utils";
import type { ComponentType, RefObject } from "react";
import type { GameCategoryId, GameItem } from "@/features/games-list";

const categoryIcons: Record<
  GameCategoryId,
  ComponentType<{ className?: string }>
> = {
  "2d-platformer": JoystickIcon,
  "board-games": CheckerboardIcon,
  "card-games": CardsIcon,
  multiplayer: UsersIcon,
  "word-puzzle": PuzzlePieceIcon,
};

const pickRandomIndex = (length: number): number => {
  if (length <= 1) {
    return 0;
  }
  const buffer = new Uint32Array(1);
  window.crypto.getRandomValues(buffer);
  return buffer[0] % length;
};

const isGameInCategory = (
  game: GameItem,
  category: GameCategoryId | "all"
): boolean => {
  if (category === "all") {
    return true;
  }
  return category === "multiplayer"
    ? game.supportsMultiplayer === true || game.category === "multiplayer"
    : game.category === category;
};

const isEditableTarget = (target: EventTarget | null): boolean => {
  if (!(target instanceof HTMLElement)) {
    return false;
  }
  const tagName = target.tagName.toLowerCase();
  return (
    tagName === "input" ||
    tagName === "textarea" ||
    tagName === "select" ||
    target.isContentEditable
  );
};

const GameCard = ({ game }: { readonly game: GameItem }) => {
  const isReady = game.status === "completed";
  const hasMultiplayer = game.supportsMultiplayer === true;

  return (
    <article className="group border-border bg-card/70 hover:bg-card hover:border-foreground/50 relative flex flex-col border transition-colors duration-150">
      <div className="relative">
        <GameArtwork slug={game.slug} />

        <div className="pointer-events-none absolute top-2.5 left-2.5 z-20 flex items-center gap-1.5">
          {hasMultiplayer ? (
            <span className="border-live-border bg-background/95 text-live inline-flex items-center gap-1 border px-2 py-0.5 text-[10px] leading-3 font-medium tracking-widest uppercase">
              <UsersThreeIcon className="size-3" weight="fill" />
              <span>Online</span>
            </span>
          ) : null}
          {isReady ? null : (
            <span className="border-border bg-background/95 text-secondary-foreground border px-2 py-0.5 text-[10px] leading-3 font-medium tracking-widest uppercase">
              Beta
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <div className="text-muted-foreground flex items-center justify-between gap-2 text-xs leading-4 tracking-wider uppercase">
            <span>{game.categoryLabel}</span>
            <span className="inline-flex shrink-0 items-center gap-1">
              <UsersIcon className="size-3.5" aria-hidden="true" />
              <span>{game.players}</span>
            </span>
          </div>

          <h2 className="font-heading text-foreground mt-1.5 text-[28px] leading-none font-medium tracking-[-0.02em] uppercase">
            <Link
              href={game.url}
              className="focus-visible:outline-ring after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-offset-[-2px]"
            >
              {game.label}
            </Link>
          </h2>

          <p className="text-muted-foreground mt-2 line-clamp-2 max-w-[46ch] text-xs leading-5">
            {game.description}
          </p>
        </div>

        <div className="mt-4 flex items-center gap-2 pt-1">
          <span
            aria-hidden="true"
            className={buttonVariants({
              variant: "default",
              size: "sm",
              className:
                "group-hover:bg-primary/90 pointer-events-none flex-1 justify-between",
            })}
          >
            <span>Play Now</span>
            <ArrowRightIcon
              className="transition-transform duration-150 ease-out group-hover:translate-x-0.5"
              data-icon="inline-end"
            />
          </span>

          {hasMultiplayer ? (
            <Link
              href={`${game.url}?mode=online`}
              className={buttonVariants({
                variant: "outline",
                size: "sm",
                className:
                  "border-live-border text-live hover:bg-live/10 relative z-20 shrink-0 px-3",
              })}
            >
              Room
            </Link>
          ) : null}
        </div>
      </div>
    </article>
  );
};

interface HomeMastheadProperties {
  readonly onPlayRandom: () => void;
  readonly onSearchChange: (value: string) => void;
  readonly searchInputRef: RefObject<HTMLInputElement | null>;
  readonly searchQuery: string;
}

const card = (game: GameItem) => <GameCard key={game.slug} game={game} />;

const HomeMasthead = ({
  onPlayRandom,
  onSearchChange,
  searchInputRef,
  searchQuery,
}: HomeMastheadProperties) => {
  return (
    <section className="border-border border-b px-4 py-6 sm:px-6 md:px-8 md:py-7">
      <div className="mx-auto flex w-full max-w-7xl flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <div className="text-muted-foreground inline-flex items-center gap-2 text-xs leading-4 tracking-widest uppercase">
            <GameControllerIcon className="size-3.5" weight="fill" />
            <span>Free Browser Arcade · Zero Ads</span>
          </div>
          <h1 className="font-heading mt-2 text-4xl leading-none font-semibold tracking-[-0.025em] uppercase sm:text-5xl">
            Choose Your Game
          </h1>
          <p className="text-muted-foreground mt-2 max-w-[60ch] text-xs leading-5 sm:text-sm sm:leading-5">
            Classic puzzles, board strategy, and real-time online multiplayer.
            No downloads or accounts required.
          </p>
        </div>

        <div className="flex w-full flex-col gap-2 sm:flex-row sm:items-center lg:w-auto">
          <div className="relative flex-1 lg:w-72">
            <label htmlFor="game-search" className="sr-only">
              Search games
            </label>
            <div className="border-border bg-card focus-within:border-foreground relative flex items-center border px-3 transition-colors">
              <MagnifyingGlassIcon className="text-muted-foreground size-4 shrink-0" />
              <Input
                ref={searchInputRef}
                id="game-search"
                type="search"
                value={searchQuery}
                onChange={(event) => {
                  onSearchChange(event.target.value);
                }}
                onKeyDown={(event) => {
                  if (!searchQuery || event.key !== "Escape") {
                    return;
                  }
                  event.preventDefault();
                  onSearchChange("");
                }}
                placeholder="Search games or genres..."
                className="h-10 border-0 bg-transparent px-2.5 text-xs focus-visible:border-0"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => {
                    onSearchChange("");
                    searchInputRef.current?.focus();
                  }}
                  aria-label="Clear search"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  <XIcon className="size-3.5" />
                </button>
              ) : (
                <kbd
                  aria-hidden="true"
                  className="border-border bg-secondary text-muted-foreground hidden border px-1.5 py-0.5 text-[10px] leading-none sm:inline-block"
                >
                  /
                </kbd>
              )}
            </div>
          </div>

          <Button
            type="button"
            variant="outline"
            size="default"
            onClick={onPlayRandom}
            className="border-border bg-card hover:bg-secondary shrink-0"
          >
            <ShuffleIcon data-icon="inline-start" />
            <span>Surprise Me</span>
          </Button>
        </div>
      </div>
    </section>
  );
};

interface CategoryFilterBarProperties {
  readonly activeCategory: GameCategoryId | "all";
  readonly onSelectCategory: (category: GameCategoryId | "all") => void;
  readonly visibleGames: GameItem[];
}

const CategoryFilterBar = ({
  activeCategory,
  onSelectCategory,
  visibleGames,
}: CategoryFilterBarProperties) => {
  return (
    <nav
      aria-label="Filter games by category"
      className="border-border bg-secondary/35 border-b"
    >
      <div className="mx-auto flex w-full max-w-7xl items-center overflow-x-auto px-4 sm:px-6 md:px-8">
        <button
          type="button"
          aria-pressed={activeCategory === "all"}
          onClick={() => {
            onSelectCategory("all");
          }}
          className={cn(
            "border-border flex shrink-0 items-center gap-2 border-b-2 px-4 py-3 text-xs leading-4 tracking-wider whitespace-nowrap uppercase transition-colors",
            activeCategory === "all"
              ? "border-b-foreground text-foreground font-semibold"
              : "text-muted-foreground hover:text-foreground border-b-transparent font-normal"
          )}
        >
          <span>All Games</span>
          <span className="tabular-nums opacity-65">{visibleGames.length}</span>
        </button>

        {GAME_CATEGORIES.map((category) => {
          const Icon = categoryIcons[category.id];
          const count = visibleGames.filter((game) =>
            isGameInCategory(game, category.id)
          ).length;
          const isSelected = activeCategory === category.id;

          return (
            <button
              key={category.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => {
                onSelectCategory(category.id);
              }}
              className={cn(
                "flex shrink-0 items-center gap-2 border-b-2 px-4 py-3 text-xs leading-4 tracking-wider whitespace-nowrap uppercase transition-colors",
                isSelected
                  ? "border-b-foreground text-foreground font-semibold"
                  : "text-muted-foreground hover:text-foreground border-b-transparent font-normal"
              )}
            >
              <Icon className="size-3.5" />
              <span>{category.label}</span>
              <span className="tabular-nums opacity-65">{count}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

const RecentGamesStrip = ({ games }: { readonly games: GameItem[] }) => {
  return (
    <section
      aria-label="Continue playing"
      className="border-border bg-secondary/25 flex flex-wrap items-center gap-2 border px-3 py-2"
    >
      <span className="text-muted-foreground inline-flex items-center gap-1.5 pr-2 text-xs leading-4 tracking-widest uppercase">
        <ClockCounterClockwiseIcon className="size-3.5" />
        <span>Continue</span>
      </span>
      {games.map((game) => {
        return (
          <Link
            key={game.slug}
            href={game.url}
            className="border-border bg-card text-foreground hover:bg-tertiary hover:text-tertiary-foreground inline-flex items-center gap-1.5 border px-2.5 py-1 text-xs leading-4 font-medium tracking-wider uppercase transition-colors"
          >
            <span>{game.label}</span>
            <ArrowRightIcon className="size-3" />
          </Link>
        );
      })}
    </section>
  );
};

const EmptyGamesState = ({
  onResetFilters,
  searchQuery,
}: {
  readonly onResetFilters: () => void;
  readonly searchQuery: string;
}) => {
  return (
    <section className="border-border bg-card/50 grid flex-1 place-items-center border px-6 py-16 text-center">
      <div className="flex max-w-md flex-col items-center">
        <GameControllerIcon className="text-muted-foreground size-8" />
        <h2 className="font-heading mt-3 text-3xl leading-none font-medium tracking-[-0.025em] uppercase">
          No Matching Games
        </h2>
        <p className="text-muted-foreground mt-2 text-xs leading-5">
          {searchQuery.trim()
            ? `No games matched "${searchQuery.trim()}". Try another keyword or clear your filters.`
            : "No games are available in this category yet."}
        </p>
        <Button
          variant="outline"
          size="sm"
          className="mt-4"
          onClick={onResetFilters}
        >
          Reset Filters
        </Button>
      </div>
    </section>
  );
};

const HomeFooter = () => {
  return (
    <footer className="border-border bg-secondary/20 border-t">
      <div className="text-muted-foreground mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-2 px-4 py-4 text-xs leading-4 tracking-wider uppercase sm:flex-row sm:items-center sm:px-6 md:px-8">
        <span>{siteMetadata.name} · Open Source · No Ads or Tracking</span>
        <div className="flex items-center gap-4">
          <a
            href={siteMetadata.authorUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors"
          >
            Built by BlankRiser
          </a>
          <a
            href={siteMetadata.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
};

const Home = () => {
  const router = useRouter();
  const searchInputReference = useRef<HTMLInputElement | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<GameCategoryId | "all">(
    "all"
  );
  const recentSlugs = useSyncExternalStore(
    subscribeRecentGames,
    getRecentGameSlugsSnapshot,
    getServerRecentGameSlugsSnapshot
  );

  const visibleGames = useMemo(() => getVisibleGames(), []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const hasModifier = event.metaKey || event.ctrlKey || event.altKey;
      if (hasModifier || event.key !== "/" || isEditableTarget(event.target)) {
        return;
      }
      event.preventDefault();
      searchInputReference.current?.focus();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const gamesBySlug = useMemo(
    () => new Map(visibleGames.map((game) => [game.slug, game])),
    [visibleGames]
  );

  const recentGames = useMemo(() => {
    const list: GameItem[] = [];
    for (const slug of recentSlugs) {
      const match = gamesBySlug.get(slug);
      if (match) {
        list.push(match);
      }
    }
    return list;
  }, [recentSlugs, gamesBySlug]);

  const filteredGames = useMemo(() => {
    const byCategory = visibleGames.filter((game) =>
      isGameInCategory(game, activeCategory)
    );
    const trimmed = searchQuery.trim();
    if (!trimmed) {
      return byCategory;
    }
    return matchSorter(byCategory, trimmed, {
      keys: ["label", "description", "categoryLabel", "players", "tags"],
    });
  }, [visibleGames, activeCategory, searchQuery]);

  const readyGames = useMemo(
    () => filteredGames.filter((game) => game.status === "completed"),
    [filteredGames]
  );

  const wipGames = useMemo(
    () => filteredGames.filter((game) => game.status === "wip"),
    [filteredGames]
  );

  const activeCategoryMeta = useMemo(
    () => GAME_CATEGORIES.find((cat) => cat.id === activeCategory),
    [activeCategory]
  );

  const handlePlayRandom = () => {
    const pool = readyGames.length > 0 ? readyGames : visibleGames;
    if (pool.length === 0) {
      return;
    }
    router.push(pool[pickRandomIndex(pool.length)].url);
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setActiveCategory("all");
  };

  const hasFilters = activeCategory !== "all" || searchQuery.trim().length > 0;

  return (
    <div className="bg-background text-foreground flex min-h-full flex-col">
      <HomeMasthead
        onPlayRandom={handlePlayRandom}
        onSearchChange={setSearchQuery}
        searchInputRef={searchInputReference}
        searchQuery={searchQuery}
      />

      <CategoryFilterBar
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        visibleGames={visibleGames}
      />

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-6 sm:px-6 md:px-8 md:py-7">
        {!hasFilters && recentGames.length > 0 ? (
          <RecentGamesStrip games={recentGames} />
        ) : null}

        {activeCategoryMeta && !searchQuery.trim() ? (
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-muted-foreground text-xs leading-5">
              {activeCategoryMeta.description}
            </p>
            <span className="text-muted-foreground text-xs tracking-widest uppercase tabular-nums">
              {filteredGames.length}{" "}
              {filteredGames.length === 1 ? "Title" : "Titles"}
            </span>
          </div>
        ) : null}

        {filteredGames.length === 0 ? (
          <EmptyGamesState
            onResetFilters={handleResetFilters}
            searchQuery={searchQuery}
          />
        ) : (
          <div className="flex flex-col gap-8">
            {readyGames.length > 0 ? (
              <section aria-label="Playable games">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
                  {readyGames.map(card)}
                </div>
              </section>
            ) : null}

            {wipGames.length > 0 ? (
              <section aria-label="In development games" className="pt-2">
                <div className="border-border mb-3 flex items-center justify-between border-b pb-2">
                  <h2 className="font-heading text-muted-foreground text-xl leading-none font-medium tracking-[-0.02em] uppercase">
                    In Development
                  </h2>
                  <span className="text-muted-foreground text-xs tracking-widest uppercase">
                    Preview Only
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
                  {wipGames.map(card)}
                </div>
              </section>
            ) : null}
          </div>
        )}
      </main>

      <HomeFooter />
    </div>
  );
};

export default Home;
