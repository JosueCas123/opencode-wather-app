import { cyan, red } from "./utils/colors.ts";
import { EXIT_KEY } from "./utils/constants.ts";
import { ask, closePrompt } from "./presentation/input.ts";
import { MENU_OPTIONS, renderMenu } from "./presentation/menu.ts";
import { printError } from "./presentation/output.ts";
import { loadState, saveState } from "./storage/citiesStorage.ts";

async function main(): Promise<void> {
  let state = await loadState();
  let running = true;
  while (running) {
    console.log(renderMenu(state));
    const raw = await ask(cyan("  Selecciona una opción: "));
    const option = MENU_OPTIONS.find((item) => item.key === raw);
    if (!option) {
      printError("Opción inválida.");
    } else if (option.key === EXIT_KEY) {
      running = false;
    } else {
      state = await option.run(state);
    }
    await saveState(state);
  }
  closePrompt();
  console.log(cyan("¡Hasta luego!"));
  process.exit(0);
}

process.on("SIGINT", () => {
  closePrompt();
  process.exit(0);
});

main().catch((error) => {
  console.error(red(`Error inesperado: ${(error as Error).message}`));
  process.exit(1);
});