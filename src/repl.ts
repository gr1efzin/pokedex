import type { State } from "./state.js";

export async function startREPL(state: State) {
  let closed = false;
  state.readline.on("close", () => {
    closed = true;
  });

  state.readline.prompt();
  for await (const input of state.readline) {
    const words = cleanInput(input);
    if (words.length === 0) {
      if (!closed) {
        state.readline.prompt();
      }
      continue;
    }

    const commandName = words[0];
    const args = words.slice(1);
    const cmd = Object.hasOwn(state.commands, commandName)
      ? state.commands[commandName]
      : undefined;

    if (!cmd) {
      console.log(
        `Unknown command: "${commandName}".`,
      );
      if (!closed) {
        state.readline.prompt();
      }
      continue;
    }

    try {
      await cmd.callback(state, ...args);
    } catch (e) {
      console.log(e);
    }

    if (!closed) {
      state.readline.prompt();
    }
  }
}

export function cleanInput(input: string): string[] {
  return input
    .toLowerCase()
    .trim()
    .split(" ")
    .filter((word) => word !== "");
}
