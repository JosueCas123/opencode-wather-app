# Revisión Weather CLI

- [x] **Colores:** definido cyan (menú), amarillo (temp), verde/rojo (ok/error) en `src/utils/colors.ts`.
- [x] **AGENTS.md:** actualizado — refleja la estructura por capas y que la app ya funciona.
- [ ] **Ciudades:** geocoding solo trae 1 resultado; nombres ambiguos pueden fallar.
- [ ] **Tests:** no existen; conviene al menos probar storage y las APIs con mocks.
- [ ] **Binario:** compila bien; revisar que `./weather` guarde datos en `~/.weather-cli/state.json`.
- [x] **Escalabilidad:** nuevas funcionalidades se agregan como `actions/*` y se registran en `MENU_OPTIONS` (`src/presentation/menu.ts`).
- [ ] **Carga:** ¿hay estado de carga en las tareas asíncronas?