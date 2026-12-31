"use client";

import { Button } from "@szum-tech/design-system/components/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@szum-tech/design-system/components/tooltip";

import { MonitorIcon, MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";
import * as React from "react";

type Theme = "system" | "light" | "dark";

const THEME_CYCLE: Array<Theme> = ["system", "light", "dark"];

const THEME_LABELS: Record<Theme, string> = {
  dark: "Dark theme",
  light: "Light theme",
  system: "System theme"
};

function isTheme(value: string | undefined): value is Theme {
  return value === "system" || value === "light" || value === "dark";
}

function ThemeIcon({ theme }: { theme: Theme }) {
  if (theme === "system") return <MonitorIcon aria-hidden="true" className="size-4" />;
  if (theme === "light") return <SunIcon aria-hidden="true" className="size-4" />;
  return <MoonIcon aria-hidden="true" className="size-4" />;
}

// The snapshot never changes, so there is nothing to subscribe to.
function subscribeToNothing() {
  return function unsubscribe() {};
}

function getClientMounted(): boolean {
  return true;
}

function getServerMounted(): boolean {
  return false;
}

/**
 * Theme toggle button component that cycles through system, light, and dark themes.
 *
 * Features:
 * - Three states: System -> Light -> Dark -> System
 * - Accessible with proper aria-labels
 * - Keyboard navigable
 * - Shows appropriate icon for current theme
 * - Tooltip showing current theme name
 *
 * @example
 * ```tsx
 * <ThemeToggle />
 * ```
 */
export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  // `false` on the server and during hydration, `true` afterwards: prevents a hydration mismatch
  const mounted = React.useSyncExternalStore(subscribeToNothing, getClientMounted, getServerMounted);

  const currentTheme: Theme = isTheme(theme) ? theme : "system";

  const cycleTheme = React.useCallback(() => {
    const currentIndex = THEME_CYCLE.indexOf(currentTheme);
    const nextIndex = (currentIndex + 1) % THEME_CYCLE.length;
    const nextTheme = THEME_CYCLE[nextIndex];
    if (nextTheme) {
      setTheme(nextTheme);
    }
  }, [currentTheme, setTheme]);

  const handleKeyDown = React.useCallback(
    (event: React.KeyboardEvent) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        cycleTheme();
      }
    },
    [cycleTheme]
  );

  // Render placeholder during SSR to prevent hydration mismatch
  if (!mounted) {
    return (
      <Button aria-label="Toggle theme" disabled size="icon" variant="ghost">
        <span className="size-4" />
      </Button>
    );
  }

  function getNextThemeLabel(): string {
    const currentIndex = THEME_CYCLE.indexOf(currentTheme);
    const nextIndex = (currentIndex + 1) % THEME_CYCLE.length;
    const nextTheme = THEME_CYCLE[nextIndex];
    return nextTheme ? THEME_LABELS[nextTheme] : THEME_LABELS.system;
  }

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          aria-label={`Current: ${THEME_LABELS[currentTheme]}. Click to switch to ${getNextThemeLabel()}`}
          onClick={cycleTheme}
          onKeyDown={handleKeyDown}
          size="icon"
          variant="ghost"
        >
          <ThemeIcon theme={currentTheme} />
        </Button>
      </TooltipTrigger>
      <TooltipContent side="bottom">
        <p>{THEME_LABELS[currentTheme]}</p>
      </TooltipContent>
    </Tooltip>
  );
}
