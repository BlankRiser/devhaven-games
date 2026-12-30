import { cn } from "@/lib/utils";

interface GameArtworkProperties {
  readonly className?: string;
  readonly slug: string;
}

const chartThreeColor = "var(--chart-3)";

const TicTacToeArtwork = () => (
  <svg
    viewBox="0 0 240 132"
    className="h-full w-full"
    aria-hidden="true"
    fill="none"
  >
    {/* Subtle winning highlight diagonal */}
    <rect
      x="68"
      y="14"
      width="32"
      height="32"
      fill="var(--tertiary)"
      className="transition-opacity duration-200 group-hover:opacity-100"
      opacity="0.8"
    />
    <rect
      x="104"
      y="50"
      width="32"
      height="32"
      fill="var(--tertiary)"
      className="transition-opacity duration-200 group-hover:opacity-100"
      opacity="0.8"
    />
    <rect
      x="140"
      y="86"
      width="32"
      height="32"
      fill="var(--tertiary)"
      className="transition-opacity duration-200 group-hover:opacity-100"
      opacity="0.8"
    />

    {/* Grid lines */}
    <line
      x1="102"
      y1="14"
      x2="102"
      y2="118"
      stroke="currentColor"
      strokeOpacity="0.45"
      strokeWidth="2"
    />
    <line
      x1="138"
      y1="14"
      x2="138"
      y2="118"
      stroke="currentColor"
      strokeOpacity="0.45"
      strokeWidth="2"
    />
    <line
      x1="68"
      y1="48"
      x2="172"
      y2="48"
      stroke="currentColor"
      strokeOpacity="0.45"
      strokeWidth="2"
    />
    <line
      x1="68"
      y1="84"
      x2="172"
      y2="84"
      stroke="currentColor"
      strokeOpacity="0.45"
      strokeWidth="2"
    />

    {/* X marks */}
    <g
      stroke="var(--foreground)"
      strokeWidth="3.5"
      strokeLinecap="square"
      className="origin-[120px_66px] transition-transform duration-200 ease-out group-hover:scale-105"
    >
      <line x1="76" y1="22" x2="92" y2="38" />
      <line x1="92" y1="22" x2="76" y2="38" />
      <line x1="112" y1="58" x2="128" y2="74" />
      <line x1="128" y1="58" x2="112" y2="74" />
      <line x1="148" y1="94" x2="164" y2="110" />
      <line x1="164" y1="94" x2="148" y2="110" />
    </g>

    {/* O marks */}
    <g stroke="currentColor" strokeOpacity="0.55" strokeWidth="3">
      <circle cx="156" cy="30" r="8.5" />
      <circle cx="84" cy="102" r="8.5" />
    </g>

    {/* Winning strike line */}
    <line
      x1="74"
      y1="20"
      x2="166"
      y2="112"
      stroke="var(--live)"
      strokeWidth="2.5"
      strokeDasharray="130"
      className="transition-opacity duration-200 group-hover:opacity-100"
      opacity="0.7"
    />
  </svg>
);

const sudokuValues = [
  { x: 90, y: 31, value: "5", given: true },
  { x: 120, y: 31, value: "3", given: false },
  { x: 150, y: 31, value: "7", given: true },
  { x: 90, y: 61, value: "6", given: true },
  { x: 120, y: 61, value: "1", given: true },
  { x: 150, y: 61, value: "9", given: false },
  { x: 90, y: 91, value: "8", given: false },
  { x: 120, y: 91, value: "4", given: true },
  { x: 150, y: 91, value: "2", given: true },
] as const;

const SudokuArtwork = () => (
  <svg
    viewBox="0 0 240 132"
    className="h-full w-full"
    aria-hidden="true"
    fill="none"
  >
    {/* Background peer strip */}
    <rect
      x="68"
      y="46"
      width="104"
      height="30"
      fill="var(--secondary)"
      opacity="0.85"
    />
    <rect
      x="104"
      y="16"
      width="32"
      height="90"
      fill="var(--secondary)"
      opacity="0.85"
    />

    {/* Active cell */}
    <rect
      x="105"
      y="16"
      width="30"
      height="30"
      fill="var(--tertiary)"
      stroke="var(--foreground)"
      strokeWidth="2"
      className="transition-transform duration-200 ease-out group-hover:-translate-y-0.5"
    />

    {/* 3x3 Sudoku box */}
    <rect
      x="75"
      y="16"
      width="90"
      height="90"
      stroke="var(--foreground)"
      strokeWidth="2"
    />
    <line
      x1="105"
      y1="16"
      x2="105"
      y2="106"
      stroke="currentColor"
      strokeOpacity="0.4"
    />
    <line
      x1="135"
      y1="16"
      x2="135"
      y2="106"
      stroke="currentColor"
      strokeOpacity="0.4"
    />
    <line
      x1="75"
      y1="46"
      x2="165"
      y2="46"
      stroke="currentColor"
      strokeOpacity="0.4"
    />
    <line
      x1="75"
      y1="76"
      x2="165"
      y2="76"
      stroke="currentColor"
      strokeOpacity="0.4"
    />

    {/* Numbers */}
    {sudokuValues.map((item) => {
      return (
        <text
          key={`${item.x}-${item.y}`}
          x={item.x}
          y={item.y + 6}
          textAnchor="middle"
          fontSize="17"
          fontFamily="var(--font-heading), sans-serif"
          fontWeight={item.given ? "700" : "500"}
          fill={item.given ? "var(--foreground)" : "var(--live)"}
        >
          {item.value}
        </text>
      );
    })}

    {/* Faint side cells hinting at 9x9 scale */}
    <g stroke="currentColor" strokeOpacity="0.16" strokeWidth="1">
      <rect x="45" y="16" width="30" height="30" />
      <rect x="45" y="46" width="30" height="30" />
      <rect x="45" y="76" width="30" height="30" />
      <rect x="165" y="16" width="30" height="30" />
      <rect x="165" y="46" width="30" height="30" />
      <rect x="165" y="76" width="30" height="30" />
    </g>

    {/* Mini keypad dots */}
    <g fill="currentColor" fillOpacity="0.22">
      <rect x="85" y="114" width="12" height="5" />
      <rect x="101" y="114" width="12" height="5" />
      <rect
        x="117"
        y="114"
        width="12"
        height="5"
        fill="var(--foreground)"
        fillOpacity="0.7"
      />
      <rect x="133" y="114" width="12" height="5" />
      <rect x="149" y="114" width="12" height="5" />
    </g>
  </svg>
);

const minesweeperCells = [
  { col: 0, row: 0, state: "num", val: "1", color: chartThreeColor },
  { col: 1, row: 0, state: "flag" },
  { col: 2, row: 0, state: "num", val: "2", color: "var(--destructive)" },
  { col: 3, row: 0, state: "hidden" },
  { col: 4, row: 0, state: "hidden" },
  { col: 0, row: 1, state: "num", val: "1", color: chartThreeColor },
  { col: 1, row: 1, state: "num", val: "2", color: "var(--live)" },
  { col: 2, row: 1, state: "num", val: "2", color: "var(--destructive)" },
  { col: 3, row: 1, state: "flag" },
  { col: 4, row: 1, state: "hidden" },
  { col: 0, row: 2, state: "open" },
  { col: 1, row: 2, state: "num", val: "1", color: chartThreeColor },
  { col: 2, row: 2, state: "hidden" },
  { col: 3, row: 2, state: "num", val: "1", color: chartThreeColor },
  { col: 4, row: 2, state: "open" },
] as const;

const MinesweeperArtwork = () => (
  <svg
    viewBox="0 0 240 132"
    className="h-full w-full"
    aria-hidden="true"
    fill="none"
  >
    <g
      transform="translate(46, 17)"
      className="transition-transform duration-200 ease-out group-hover:-translate-y-0.5"
    >
      {minesweeperCells.map((cell) => {
        const x = cell.col * 30;
        const y = cell.row * 30;
        const isHidden = cell.state === "hidden" || cell.state === "flag";
        return (
          <g key={`${cell.col}-${cell.row}`}>
            <rect
              x={x + 1}
              y={y + 1}
              width="27"
              height="27"
              fill={isHidden ? "var(--secondary)" : "var(--card)"}
              stroke="currentColor"
              strokeOpacity={isHidden ? "0.42" : "0.18"}
              strokeWidth="1"
            />
            {cell.state === "num" ? (
              <text
                x={x + 14.5}
                y={y + 20}
                textAnchor="middle"
                fontSize="16"
                fontFamily="var(--font-heading), sans-serif"
                fontWeight="700"
                fill={cell.color}
              >
                {cell.val}
              </text>
            ) : null}
            {cell.state === "flag" ? (
              <g transform={`translate(${x + 8}, ${y + 6})`}>
                <line
                  x1="3"
                  y1="16"
                  x2="11"
                  y2="16"
                  stroke="var(--foreground)"
                  strokeWidth="1.8"
                />
                <line
                  x1="6"
                  y1="3"
                  x2="6"
                  y2="16"
                  stroke="var(--foreground)"
                  strokeWidth="1.8"
                />
                <polygon points="6,3 15,7.5 6,11.5" fill="var(--destructive)" />
              </g>
            ) : null}
          </g>
        );
      })}
    </g>

    {/* Mini minefield frame */}
    <rect
      x="43"
      y="14"
      width="154"
      height="95"
      stroke="currentColor"
      strokeOpacity="0.22"
      strokeDasharray="3 3"
    />
    <text
      x="120"
      y="122"
      textAnchor="middle"
      fontSize="9"
      fontFamily="var(--font-sans), monospace"
      letterSpacing="0.16em"
      fill="currentColor"
      fillOpacity="0.5"
    >
      02 FLAGS · SECTOR CLEAR
    </text>
  </svg>
);

const spiderCards = [
  { rank: "K", suit: "♠", x: 54, y: 18, rotate: -6 },
  { rank: "Q", suit: "♠", x: 84, y: 15, rotate: -2 },
  { rank: "J", suit: "♠", x: 114, y: 15, rotate: 2 },
  { rank: "10", suit: "♠", x: 144, y: 18, rotate: 6 },
] as const;

const SpiderSolitaireArtwork = () => (
  <svg
    viewBox="0 0 240 132"
    className="h-full w-full"
    aria-hidden="true"
    fill="none"
  >
    {/* Background face-down stack */}
    <rect
      x="18"
      y="30"
      width="28"
      height="42"
      fill="var(--secondary)"
      stroke="currentColor"
      strokeOpacity="0.35"
    />
    <rect
      x="22"
      y="34"
      width="28"
      height="42"
      fill="var(--secondary)"
      stroke="currentColor"
      strokeOpacity="0.45"
    />

    {/* Fanned descending run */}
    {spiderCards.map((card, index) => {
      return (
        <g
          key={card.rank}
          transform={`translate(${card.x}, ${card.y}) rotate(${card.rotate} 22 44)`}
          className={cn(
            "transition-transform duration-200 ease-out",
            index === 3 && "group-hover:-translate-y-1.5",
            index === 2 && "group-hover:-translate-y-1",
            index === 1 && "group-hover:-translate-y-0.5"
          )}
        >
          <rect
            width="46"
            height="70"
            fill="var(--card)"
            stroke="var(--foreground)"
            strokeWidth="1.5"
          />
          <rect
            x="3"
            y="3"
            width="40"
            height="64"
            stroke="currentColor"
            strokeOpacity="0.16"
          />
          <text
            x="8"
            y="18"
            fontSize="14"
            fontFamily="var(--font-heading), sans-serif"
            fontWeight="700"
            fill="var(--foreground)"
          >
            {card.rank}
          </text>
          <text
            x="23"
            y="46"
            textAnchor="middle"
            fontSize="24"
            fill="var(--foreground)"
          >
            {card.suit}
          </text>
        </g>
      );
    })}

    {/* Completed run indicator */}
    <rect
      x="68"
      y="104"
      width="104"
      height="14"
      fill="var(--tertiary)"
      stroke="var(--live)"
      strokeOpacity="0.45"
    />
    <text
      x="120"
      y="114"
      textAnchor="middle"
      fontSize="8.5"
      fontFamily="var(--font-sans), monospace"
      letterSpacing="0.14em"
      fill="var(--tertiary-foreground)"
    >
      K → A SEQUENCE
    </text>
  </svg>
);

const PacmanArtwork = () => (
  <svg
    viewBox="0 0 240 132"
    className="h-full w-full"
    aria-hidden="true"
    fill="none"
  >
    {/* Dark retro maze plate */}
    <rect
      x="20"
      y="12"
      width="200"
      height="108"
      fill="oklch(18.2% 0.005 85deg)"
      stroke="var(--foreground)"
      strokeOpacity="0.35"
      strokeWidth="1.5"
    />

    {/* Maze corridors */}
    <g stroke="oklch(62% 0.16 258deg)" strokeWidth="2.5">
      <rect x="30" y="22" width="180" height="88" />
      <rect x="48" y="38" width="44" height="16" />
      <rect x="148" y="38" width="44" height="16" />
      <rect x="48" y="78" width="56" height="16" />
      <rect x="136" y="78" width="56" height="16" />
      <line x1="120" y1="22" x2="120" y2="46" />
    </g>

    {/* Power pellet */}
    <circle cx="39" cy="31" r="4" fill="oklch(92.5% 0.041 91.72deg)" />

    {/* Dot trail */}
    <g fill="oklch(92.5% 0.041 91.72deg)" fillOpacity="0.8">
      <circle cx="105" cy="66" r="2.2" />
      <circle cx="119" cy="66" r="2.2" />
      <circle cx="133" cy="66" r="2.2" />
      <circle cx="147" cy="66" r="2.2" />
    </g>

    {/* Pac-Man */}
    <path
      d="M84 66 L94 59 A12 12 0 1 0 94 73 Z"
      fill="oklch(86% 0.17 95deg)"
      className="transition-transform duration-200 ease-out group-hover:translate-x-1.5"
    />

    {/* Ghosts */}
    <g className="transition-transform duration-200 ease-out group-hover:-translate-x-1">
      <path
        d="M160 66 C160 58 176 58 176 66 L176 74 L172 71 L168 74 L164 71 L160 74 Z"
        fill="oklch(66% 0.2 25deg)"
      />
      <circle cx="165" cy="65" r="2" fill="oklch(96% 0.01 90deg)" />
      <circle cx="171" cy="65" r="2" fill="oklch(96% 0.01 90deg)" />
    </g>
    <g className="transition-transform duration-200 ease-out group-hover:-translate-x-1.5">
      <path
        d="M182 66 C182 58 198 58 198 66 L198 74 L194 71 L190 74 L186 71 L182 74 Z"
        fill="oklch(76% 0.14 210deg)"
      />
      <circle cx="187" cy="65" r="2" fill="oklch(96% 0.01 90deg)" />
      <circle cx="193" cy="65" r="2" fill="oklch(96% 0.01 90deg)" />
    </g>
  </svg>
);

const hangmanSlots = [
  { char: "P", x: 112 },
  { char: "U", x: 132 },
  { char: "Z", x: 152 },
  { char: "_", x: 172 },
  { char: "_", x: 192 },
  { char: "E", x: 212 },
] as const;

const miniKeys = ["Q", "W", "E", "R", "T", "Y"] as const;

const HangmanArtwork = () => (
  <svg
    viewBox="0 0 240 132"
    className="h-full w-full"
    aria-hidden="true"
    fill="none"
  >
    {/* Gallows frame */}
    <g stroke="var(--foreground)" strokeWidth="2.5" strokeLinecap="square">
      <line x1="28" y1="108" x2="88" y2="108" />
      <line x1="48" y1="108" x2="48" y2="20" />
      <line x1="48" y1="20" x2="86" y2="20" />
      <line x1="48" y1="36" x2="64" y2="20" />
      <line x1="86" y1="20" x2="86" y2="34" />
    </g>

    {/* Stick figure */}
    <g
      stroke="var(--destructive)"
      strokeWidth="2.2"
      className="origin-[86px_34px] transition-transform duration-300 ease-out group-hover:rotate-3"
    >
      <circle cx="86" cy="43" r="8" fill="var(--card)" />
      <line x1="86" y1="51" x2="86" y2="75" />
      <line x1="86" y1="58" x2="74" y2="68" />
      <line x1="86" y1="58" x2="98" y2="68" />
      <line x1="86" y1="75" x2="76" y2="91" />
      <line x1="86" y1="75" x2="96" y2="91" />
    </g>

    {/* Word slots */}
    {hangmanSlots.map((slot) => {
      return (
        <g key={slot.x}>
          <line
            x1={slot.x - 7}
            y1="82"
            x2={slot.x + 7}
            y2="82"
            stroke="var(--foreground)"
            strokeWidth="2"
          />
          {slot.char === "_" ? null : (
            <text
              x={slot.x}
              y="75"
              textAnchor="middle"
              fontSize="18"
              fontFamily="var(--font-heading), sans-serif"
              fontWeight="700"
              fill="var(--foreground)"
            >
              {slot.char}
            </text>
          )}
        </g>
      );
    })}

    {/* Mini keyboard tiles */}
    <g>
      {miniKeys.map((key, index) => {
        return (
          <g key={key} transform={`translate(${108 + index * 19}, 94)`}>
            <rect
              width="15"
              height="16"
              fill={key === "E" ? "var(--tertiary)" : "var(--secondary)"}
              stroke="currentColor"
              strokeOpacity="0.3"
            />
            <text
              x="7.5"
              y="11.5"
              textAnchor="middle"
              fontSize="8.5"
              fontFamily="var(--font-sans), monospace"
              fill="var(--foreground)"
            >
              {key}
            </text>
          </g>
        );
      })}
    </g>
  </svg>
);

const FlappyBirdArtwork = () => (
  <svg
    viewBox="0 0 240 132"
    className="h-full w-full"
    aria-hidden="true"
    fill="none"
  >
    <rect
      x="20"
      y="12"
      width="200"
      height="108"
      fill="var(--secondary)"
      stroke="currentColor"
      strokeOpacity="0.28"
    />

    {/* Pipes */}
    <g
      fill="var(--live)"
      fillOpacity="0.72"
      stroke="var(--foreground)"
      strokeWidth="1.2"
    >
      <rect x="130" y="12" width="22" height="36" />
      <rect x="127" y="42" width="28" height="8" />
      <rect x="130" y="84" width="22" height="36" />
      <rect x="127" y="80" width="28" height="8" />
      <rect x="182" y="12" width="22" height="24" />
      <rect x="182" y="68" width="22" height="52" />
    </g>

    {/* Bird */}
    <g className="transition-transform duration-200 ease-out group-hover:-translate-y-1.5">
      <rect
        x="68"
        y="56"
        width="22"
        height="16"
        fill="oklch(86% 0.17 95deg)"
        stroke="var(--foreground)"
        strokeWidth="1.5"
      />
      <rect x="82" y="60" width="4" height="4" fill="var(--foreground)" />
      <polygon
        points="90,63 98,66 90,69"
        fill="var(--destructive)"
        stroke="var(--foreground)"
        strokeWidth="1"
      />
    </g>

    {/* Dashed flight arc */}
    <path
      d="M36 74 Q54 68 66 64"
      stroke="currentColor"
      strokeOpacity="0.4"
      strokeDasharray="3 3"
      strokeWidth="1.5"
    />
  </svg>
);

const DefaultArtwork = () => {
  return (
    <svg
      viewBox="0 0 240 132"
      className="h-full w-full"
      aria-hidden="true"
      fill="none"
    >
      <rect
        x="68"
        y="28"
        width="104"
        height="76"
        stroke="currentColor"
        strokeOpacity="0.35"
        strokeWidth="1.5"
      />
      <circle
        cx="120"
        cy="66"
        r="18"
        stroke="var(--foreground)"
        strokeWidth="2"
      />
    </svg>
  );
};

const renderArtwork = (slug: string) => {
  switch (slug) {
    case "tic-tac-toe": {
      return <TicTacToeArtwork />;
    }
    case "sudoku": {
      return <SudokuArtwork />;
    }
    case "minesweeper": {
      return <MinesweeperArtwork />;
    }
    case "spider-solitaire": {
      return <SpiderSolitaireArtwork />;
    }
    case "pacman": {
      return <PacmanArtwork />;
    }
    case "hangman": {
      return <HangmanArtwork />;
    }
    case "flappy-bird": {
      return <FlappyBirdArtwork />;
    }
    default: {
      return <DefaultArtwork />;
    }
  }
};

export const GameArtwork = ({ slug, className }: GameArtworkProperties) => {
  return (
    <div
      className={cn(
        "border-border bg-background/70 relative aspect-[16/9] w-full overflow-hidden border-b p-2",
        className
      )}
    >
      {/* Subtle architectural grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06] dark:opacity-[0.09]"
        style={{
          backgroundImage:
            "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
          backgroundSize: "16px 16px",
        }}
      />
      <div className="relative z-10 h-full w-full">{renderArtwork(slug)}</div>
    </div>
  );
};
