#!/usr/bin/env node

/**
 * A simplified and robust launcher for the CodeMind MCP server,
 * designed for maximum compatibility with `npx`.
 *
 * This script uses a direct relative import, relying on Node.js's module
 * resolution to find the main server file from the `bin` directory.
 */
try {
  await import('../dist/index.js');
} catch (err) {
  console.error(`[CodeMind-Launcher] A critical error occurred:`, err);
  process.exit(1);
}