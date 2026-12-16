// log.ts — small formatting helpers for the console report.

export function formatBytes(n: number): string {
  const kib = n / 1024;
  return n < 1024 ? `${n} B` : `${kib.toFixed(1)} KiB`;
}

export function formatCount(n: number): string {
  return n.toLocaleString("en-US");
}

export function banner(name: string): string {
  return `== ${name} ==`;
}