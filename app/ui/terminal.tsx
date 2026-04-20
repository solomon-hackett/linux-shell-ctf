"use client";
import { useRef, useState } from "react";
import { useTerminal } from "@/app/hooks/commands";

export default function Terminal({ path }: { path: string }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const histEndRef = useRef<HTMLDivElement>(null);
  const [hist, setHist] = useState<string[]>([
    "Welcome USER, this is your Linux CLI Sandbox Environment.",
  ]);

  const { ls, cd, cat, ip } = useTerminal();

  const handlers: Record<string, (args: string[]) => string> = {
    ls: (args) => ls(args[0]),
    cd: (args) => cd(args[0] ?? "/home"),
    cat: (args) => cat(args[0]),
    ip: () => ip(),
  };

  function handleCommand(command: string) {
    const trimmed = command.trim();
    const [cmd, ...args] = trimmed.split(" ");

    setHist((prev) => [
      ...prev,
      `linux-box:${path === "/home" ? "~" : path}# ${trimmed}`,
    ]);

    const handler = handlers[cmd];
    const output = handler ? handler(args) : `${cmd}: command not found`;

    if (output) setHist((prev) => [...prev, output]);
    if (inputRef.current) inputRef.current.value = "";
    setTimeout(() => histEndRef.current?.scrollIntoView(), 0);
  }

  return (
    <div className="flex flex-col bg-black w-screen h-screen font-mono text-green-400 text-sm">
      <div className="flex flex-col flex-1 justify-end px-2 py-2 overflow-y-auto">
        <div>
          {hist.map((line, i) => (
            <p key={i} className="break-all leading-snug whitespace-pre-wrap">
              {line.split("  ").map((word, j) => (
                <span key={j}>
                  {j > 0 && "  "}
                  {word.startsWith("DIR:") ? (
                    <span className="text-blue-400">{word.slice(4)}</span>
                  ) : (
                    word
                  )}
                </span>
              ))}
            </p>
          ))}
          <div ref={histEndRef} />
        </div>
      </div>
      <div className="flex gap-2 px-2 py-2 border-green-800 border-t shrink-0">
        <div className="flex">
          <p>linux-box:</p>
          <p className="text-blue-400">{path === "/home" ? "~" : path}</p>
          <p>#</p>
        </div>
        <input
          ref={inputRef}
          type="text"
          className="flex-1 bg-transparent border-none outline-none text-green-400 caret-green-400"
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleCommand((e.target as HTMLInputElement).value);
            }
          }}
          autoFocus
        />
      </div>
    </div>
  );
}
