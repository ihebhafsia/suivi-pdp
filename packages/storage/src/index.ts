import { constants } from 'node:fs';
import { access, mkdir, readFile, rename, stat, writeFile } from 'node:fs/promises';
import { dirname, isAbsolute, relative, resolve } from 'node:path';
import { randomUUID } from 'node:crypto';

export interface StoredObject {
  key: string;
  size: number;
}

export interface StorageProvider {
  ensureReady(): Promise<void>;
  health(): Promise<void>;
  put(key: string, content: Uint8Array): Promise<StoredObject>;
  read(key: string): Promise<Buffer>;
}

export class UnsafeStorageKeyError extends Error {
  constructor() {
    super('Storage key resolves outside the private storage root.');
    this.name = 'UnsafeStorageKeyError';
  }
}

export class LocalStorageProvider implements StorageProvider {
  private readonly root: string;

  constructor(root: string) {
    this.root = resolve(root);
  }

  async ensureReady(): Promise<void> {
    await mkdir(this.root, { recursive: true });
  }

  async health(): Promise<void> {
    await this.ensureReady();
    await access(this.root, constants.R_OK | constants.W_OK);
  }

  async put(key: string, content: Uint8Array): Promise<StoredObject> {
    const target = this.resolveKey(key);
    await mkdir(dirname(target), { recursive: true });

    const temporaryTarget = `${target}.${randomUUID()}.tmp`;
    await writeFile(temporaryTarget, content, { flag: 'wx', mode: 0o600 });
    await rename(temporaryTarget, target);

    const metadata = await stat(target);
    return { key, size: metadata.size };
  }

  async read(key: string): Promise<Buffer> {
    return readFile(this.resolveKey(key));
  }

  private resolveKey(key: string): string {
    if (!key || isAbsolute(key) || key.includes('\0')) {
      throw new UnsafeStorageKeyError();
    }

    const target = resolve(this.root, key);
    const relativeTarget = relative(this.root, target);
    if (
      relativeTarget === '..' ||
      relativeTarget.startsWith(`..\\`) ||
      relativeTarget.startsWith('../') ||
      isAbsolute(relativeTarget)
    ) {
      throw new UnsafeStorageKeyError();
    }

    return target;
  }
}
