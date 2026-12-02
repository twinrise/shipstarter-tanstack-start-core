import { MonitorIcon, Moon02Icon, Sun03Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

export interface ColorModeLabels {
  readonly group: string;
  readonly system: string;
  readonly light: string;
  readonly dark: string;
}

const englishLabels: ColorModeLabels = {
  group: "Color mode",
  system: "System",
  light: "Light",
  dark: "Dark",
};

interface ColorModeToggleProps {
  /** Override any label, for example with translations. */
  readonly labels?: Partial<ColorModeLabels>;
}

// The saved mode lives in localStorage, so the server cannot know it. Report "not hydrated" during
// SSR and hydration, then "hydrated" after, so both renders produce the same markup.
const noSubscription = () => () => true;
const useHydrated = () =>
  useSyncExternalStore(
    noSubscription,
    () => true,
    () => false
  );

export const ColorModeToggle = ({ labels }: ColorModeToggleProps) => {
  const { theme, setTheme } = useTheme();
  const hydrated = useHydrated();
  const text = { ...englishLabels, ...labels };

  const modes = [
    { value: "system", label: text.system, icon: MonitorIcon },
    { value: "light", label: text.light, icon: Sun03Icon },
    { value: "dark", label: text.dark, icon: Moon02Icon },
  ];
  const hasTheme = theme !== undefined && theme !== "";
  const selected = hydrated && hasTheme ? [theme] : [];

  return (
    <ToggleGroup
      aria-label={text.group}
      spacing={0.5}
      className="bg-muted rounded-full p-0.5"
      value={selected}
      onValueChange={([value]) => {
        // Pressing the active item would clear the group. Keep the current mode instead.
        if (value !== undefined && value !== "") {
          setTheme(value);
        }
      }}
    >
      {modes.map(({ value, label, icon }) => (
        <ToggleGroupItem
          key={value}
          value={value}
          aria-label={label}
          title={label}
          className="text-muted-foreground hover:text-foreground aria-pressed:border-border aria-pressed:bg-background aria-pressed:text-foreground size-8 rounded-full border border-transparent p-0 hover:bg-transparent"
        >
          <HugeiconsIcon
            icon={icon}
            strokeWidth={2}
            className="size-3.5"
            aria-hidden="true"
          />
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
};
