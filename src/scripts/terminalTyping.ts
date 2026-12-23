const COMMAND_CHAR_MS = 55;
const OUTPUT_CHAR_MS = 22;
const LINE_PAUSE_MS = 220;

const wait = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

type Line = { target: HTMLElement; text: string; row: HTMLElement | null; charMs: number };

function prepare(target: HTMLElement): Line {
  const row = target.closest<HTMLElement>("[data-terminal-line]");
  const line = { target, text: target.textContent?.trim() ?? "", row, charMs: row ? OUTPUT_CHAR_MS : COMMAND_CHAR_MS };
  row?.toggleAttribute("data-pending", true);
  return line;
}

function openLine({ target, text, row }: Line, cursor: HTMLElement): { typed: Text; rest: HTMLElement } {
  const typed = document.createTextNode("");
  // Lo que falta por escribir ocupa su sitio, para que las líneas no salten al llenarse
  const rest = document.createElement("span");
  rest.className = "opacity-0 print:opacity-100";
  rest.textContent = text;
  target.replaceChildren(typed, cursor, rest);
  row?.removeAttribute("data-pending");
  return { typed, rest };
}

async function typeLine(line: Line, cursor: HTMLElement): Promise<void> {
  const { text, charMs } = line;
  const { typed, rest } = openLine(line, cursor);

  for (let length = 1; length <= text.length; length++) {
    await wait(charMs);
    typed.data = text.slice(0, length);
    rest.textContent = text.slice(length);
  }
  await wait(LINE_PAUSE_MS);
}

export function initTerminalTyping(): void {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  document.querySelectorAll<HTMLElement>("[data-terminal]").forEach((terminal) => {
    const cursor = terminal.querySelector<HTMLElement>("[data-terminal-cursor]");
    const cursorHome = cursor?.parentElement;
    if (!cursor || !cursorHome) return;

    const lines = [...terminal.querySelectorAll<HTMLElement>("[data-terminal-text]")].map(prepare);
    cursor.toggleAttribute("data-typing", true);
    openLine(lines[0], cursor);

    const type = async () => {
      for (const line of lines) {
        await typeLine(line, cursor);
        line.target.textContent = line.text;
      }
      cursor.removeAttribute("data-typing");
      cursorHome.append(cursor);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some(({ isIntersecting }) => isIntersecting)) return;
        observer.disconnect();
        void type();
      },
      { threshold: 0.4 },
    );
    observer.observe(terminal);
  });
}
