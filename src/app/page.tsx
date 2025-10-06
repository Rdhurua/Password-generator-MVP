"use client";
import { useState } from "react";

export default function Home() {
  const [length, setLength] = useState(12);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [password, setPassword] = useState("");

  const generatePassword = () => {
    const letters = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ";
    const numbers = "23456789";
    const symbols = "!@#$%^&*";
    let chars = letters;
    if (includeNumbers) chars += numbers;
    if (includeSymbols) chars += symbols;

    let pass = "";
    for (let i = 0; i < length; i++) {
      pass += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setPassword(pass);
  };

  const copyPassword = () => {
    navigator.clipboard.writeText(password);
    setTimeout(() => navigator.clipboard.writeText(""), 10000); // clears after 10s
  };

  return (
    <div className="flex flex-col items-center justify-center p-6">
      <h1 className="text-2xl font-bold mb-4">Password Generator</h1>
      <div className="space-y-3 w-full max-w-sm">
        <input
          type="range"
          min={6}
          max={24}
          value={length}
          onChange={(e) => setLength(Number(e.target.value))}
          className="w-full"
        />
        <div>Length: {length}</div>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={includeNumbers} onChange={() => setIncludeNumbers(!includeNumbers)} />
          Include Numbers
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={includeSymbols} onChange={() => setIncludeSymbols(!includeSymbols)} />
          Include Symbols
        </label>
        <button onClick={generatePassword} className="bg-blue-500 text-white px-4 py-2 rounded">
          Generate
        </button>
        {password && (
          <div className="mt-4 flex gap-2 items-center">
            <input type="text" readOnly value={password} className="border p-2 flex-1" />
            <button onClick={copyPassword} className="bg-green-500 text-white px-2 py-1 rounded">
              Copy
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
