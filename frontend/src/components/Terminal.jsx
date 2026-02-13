import React, { useState, useEffect, useRef } from "react";

const commands = {
  help: "Available commands: help, about, work, contact, clear, neofetch, whoami, ls",
  whoami: "mohammad",
  about: "Opening Profile...",
  work: "Opening Projects...",
  contact: "Opening Contact Info...",
  clear: "CLEAR_C",
  ls: "Desktop  Documents  Downloads  Music  Pictures  Public  Templates  Videos",
  neofetch: `
            .-.           mohammad@kali
        .-'  o  '.        -------------
     '-.  .  .-'          OS: Kali GNU/Linux Rolling x86_64
       '|  |  '|          Host: KVM/QEMU
       '|  |  '|          Kernel: 6.8.0-kali3-amd64
     .-'  '  '-.          Uptime: 2 hours
        '-.  o  .-'       Packages: 2420 (dpkg)
           '-'            Shell: zsh 5.9
                          DE: GNOME 46
                          Theme: Kali-Dark [GTK2/3]
                          Icons: Flat-Remix-Blue [GTK2/3]
                          CPU: Intel i9-14900K (24) @ 5.0GHz
                          Memory: 2048MiB / 64301MiB
`,
};

const Terminal = ({ onCommand }) => {
  const [history, setHistory] = useState([
    { type: "output", content: "┌──(mohammad㉿kali)-[~]" },
    { type: "output", content: "└─$ neofetch" },
    { type: "raw", content: commands.neofetch },
    { type: "output", content: "┌──(mohammad㉿kali)-[~]" },
    { type: "output", content: '└─$ Type "help" to see available commands.' },
  ]);
  const [input, setInput] = useState("");
  const inputRef = useRef(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      const cmd = input.trim().toLowerCase();
      const newHistory = [
        ...history,
        { type: "output", content: "┌──(mohammad㉿kali)-[~]" },
        { type: "prompt", content: input },
      ];

      if (cmd === "clear") {
        setHistory([]);
      } else if (commands[cmd]) {
        if (cmd === "neofetch") {
          newHistory.push({ type: "raw", content: commands[cmd] });
        } else {
          newHistory.push({ type: "output", content: commands[cmd] });
        }

        if (["about", "work", "contact"].includes(cmd)) {
          onCommand(cmd);
        }
      } else if (cmd !== "") {
        newHistory.push({
          type: "error",
          content: `zsh: command not found: ${cmd}`,
        });
      }
      setHistory(newHistory);
      setInput("");
    }
  };

  return (
    <div
      className="h-full w-full p-2 font-mono text-[13px] overflow-y-auto text-gray-300 selection:bg-blue-500/30"
      style={{
        backgroundColor: "#0d0d0d", // Darker Kali BG
        fontFamily: "'JetBrains Mono', monospace",
      }}
      onClick={() => inputRef.current?.focus()}
    >
      {history.map((line, i) => {
        if (line.type === "prompt") {
          return (
            <div key={i} className="mb-0 flex items-center">
              <span className="text-blue-500 font-bold mr-2">└─$</span>
              <span className="text-white font-bold">{line.content}</span>
            </div>
          );
        }
        if (line.type === "raw") {
          return (
            <pre
              key={i}
              className="whitespace-pre-wrap text-gray-300 leading-tight my-2 font-bold select-text"
            >
              {line.content}
            </pre>
          );
        }
        if (line.type === "error") {
          return (
            <div key={i} className="text-red-400 my-1">
              {line.content}
            </div>
          );
        }
        return (
          <div key={i} className="text-gray-300 my-1 font-bold">
            {line.content}
          </div>
        );
      })}

      <div className="mt-0">
        <div className="flex flex-col">
          <span className="text-blue-500 font-bold">
            ┌──(mohammad㉿kali)-[~]
          </span>
          <div className="flex items-center">
            <span className="text-blue-500 font-bold mr-2">└─$</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="bg-transparent border-none outline-none text-white flex-1 caret-white font-bold p-0 m-0 h-5"
              autoFocus
              spellCheck="false"
            />
          </div>
        </div>
      </div>
      <div ref={bottomRef} />
    </div>
  );
};

export default Terminal;
