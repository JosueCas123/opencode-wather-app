export const CLI_NAME = "WEATHER CLI";

export const MENU_BORDER = "════════════════════════════════════════";

export const BANNER =
  `${MENU_BORDER}\n` +
  `         ${CLI_NAME}\n` +
  MENU_BORDER;

export const UNIT_OPTIONS: [string, string] = ["°C", "°F"];

export const DEFAULT_UNIT = "celsius" as const;

export const EXIT_KEY = "9";