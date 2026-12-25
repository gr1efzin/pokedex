# Pokedex CLI

An interactive TypeScript REPL for exploring the Pokémon world, catching Pokémon, and tracking your collection using the [PokeAPI](https://pokeapi.co/).

## Prerequisites

- Node.js (`22.15.0` in `.nvmrc`)
- npm

## Getting Started

```bash
npm install
npm run dev
```

This compiles the TypeScript sources in `src/` to `dist/` and starts the `Pokedex > ` prompt.

## Available Commands

| Command | Description |
| --- | --- |
| `help` | Displays a help message listing all registered commands |
| `map` | Displays the next 20 location areas in the Pokémon world |
| `mapb` | Displays the previous 20 location areas |
| `explore <location>` | Lists Pokémon found in the given location area |
| `catch <pokemon>` | Attempts to catch a Pokémon (harder with higher `base_experience`) |
| `inspect <pokemon>` | Displays height, weight, stats, and types of a caught Pokémon |
| `pokedex` | Lists all Pokémon you have caught in the current session |
| `exit` | Closes the readline interface, stops the cache cleanup timer, and exits |

## Scripts

- `npm run build` — Compile TypeScript (`npx tsc`)
- `npm start` — Run the compiled CLI (`node dist/main.js`)
- `npm run dev` — Build and run the CLI (`npx tsc && node dist/main.js`)
- `npm test` — Run Vitest tests (`vitest --run`)

## Project Structure

```text
src/
  main.ts             Entry point; initializes state and starts the REPL
  repl.ts             Async REPL loop and input cleaning
  state.ts            Shared State / CLICommand types and initState()
  commands.ts         Command registry (getCommands())
  command_help.ts     help command handler
  command_exit.ts     exit command handler
  command_map.ts      map and mapb command handlers
  command_explore.ts  explore command handler
  command_catch.ts    catch command handler
  command_inspect.ts  inspect command handler
  command_pokedex.ts  pokedex command handler
  pokeapi.ts          PokeAPI client and response types
  pokecache.ts        In-memory TTL cache with background reaping
  *.test.ts           Vitest unit tests
```

## Notes

- API responses are cached in memory for 5 minutes (`300_000` ms) to avoid redundant network requests during a session.
- Caught Pokémon are stored in memory for the current session only.
