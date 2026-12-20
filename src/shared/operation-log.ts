import fs from 'node:fs';
import { open } from 'node:fs/promises';

export type OperationLog = {
  write(entry: { action: string; entity: string; id?: number }): Promise<void>;
  close(): Promise<void>;
};

export async function openOperationLog(path: string): Promise<OperationLog> {
  const handle = await open(path, 'a');

  return {
    async write(entry) {
      const line = `${new Date().toISOString()} ${JSON.stringify(entry)}\n`;
      await handle.write(line, undefined, 'utf8');
    },
    async close() {
      await handle.close();
    },
  };
}

export function appendOperationLog(filePath: string, message: string): void {
  const fd = fs.openSync(filePath, 'a');
  try {
    const line = `${new Date().toISOString()} ${message}\n`;
    fs.writeSync(fd, line, null, 'utf8');
  } finally {
    fs.closeSync(fd);
  }
}