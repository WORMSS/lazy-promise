import { describe, it, expect, vi } from 'vitest';
import { lazyThenable, lazyPromise, lazy } from './index.ts';

describe('lazyThenable', () => {
  it('defers factory execution until awaited', async () => {
    const factory = vi.fn(() => 42);
    const thenable = lazyThenable(factory);
    expect(factory).not.toHaveBeenCalled();
    await thenable;
    expect(factory).toHaveBeenCalledOnce();
  });

  it('calls factory only once across multiple awaits', async () => {
    const factory = vi.fn(() => 42);
    const thenable = lazyThenable(factory);
    await thenable;
    await thenable;
    await thenable;
    expect(factory).toHaveBeenCalledOnce();
  });

  it('resolves with the factory return value', async () => {
    const result = await lazyThenable(() => 'hello');
    expect(result).toBe('hello');
  });

  it('resolves with a promise returned by the factory', async () => {
    const result = await lazyThenable(() => Promise.resolve(99));
    expect(result).toBe(99);
  });

  it('propagates rejection from factory promise', async () => {
    const err = new Error('boom');
    await expect(lazyThenable(() => Promise.reject(err))).rejects.toThrow('boom');
  });

  it('propagates thrown error from factory', async () => {
    await expect(
      lazyThenable(() => {
        throw new Error('thrown');
      }),
    ).rejects.toThrow('thrown');
  });

  it('returns a PromiseLike, not a full Promise', () => {
    const thenable = lazyThenable(() => 1);
    expect(typeof thenable.then).toBe('function');
    expect(thenable instanceof Promise).toBe(false);
  });
});

describe('exports', () => {
  it('lazyPromise is an alias for lazyThenable', () => {
    expect(lazyPromise).toBe(lazyThenable);
  });

  it('lazy is an alias for lazyThenable', () => {
    expect(lazy).toBe(lazyThenable);
  });
});
