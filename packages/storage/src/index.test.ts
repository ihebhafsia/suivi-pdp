import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { afterEach, describe, expect, it } from 'vitest';

import { LocalStorageProvider, UnsafeStorageKeyError } from './index';

const temporaryDirectories: string[] = [];

afterEach(async () => {
  for (const directory of temporaryDirectories.splice(0)) {
    await rm(directory, { recursive: true, force: true });
  }
});

describe('LocalStorageProvider', () => {
  it('writes and reads a private object', async () => {
    const root = await mkdtemp(join(tmpdir(), 'pdp-storage-'));
    temporaryDirectories.push(root);
    const storage = new LocalStorageProvider(root);

    const stored = await storage.put('documents/example.txt', Buffer.from('contenu fictif'));

    expect(stored.size).toBeGreaterThan(0);
    await expect(storage.read('documents/example.txt')).resolves.toEqual(
      Buffer.from('contenu fictif'),
    );
  });

  it('rejects path traversal', async () => {
    const root = await mkdtemp(join(tmpdir(), 'pdp-storage-'));
    temporaryDirectories.push(root);
    const storage = new LocalStorageProvider(root);

    await expect(storage.put('../outside.txt', Buffer.from('x'))).rejects.toBeInstanceOf(
      UnsafeStorageKeyError,
    );
  });
});
