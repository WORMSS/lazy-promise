/**
 * Returns a PromiseLike that defers calling `factory` until the first `.then()` call.
 * Subsequent `.then()` calls reuse the same promise without re-invoking the factory.
 * Despite being a PromiseLike rather than a full Promise, it works perfectly with async/await.
 *
 * @example
 * const items = lazyThenable(() => someApi.getItems());
 * // someApi.getItems() is not called yet
 * const result = await items; // called here, on first await
 * const result2 = await items; // reuses the same request
 */
export function lazyThenable<T>(factory: () => T | PromiseLike<T>): PromiseLike<T> {
  let promise: Promise<T>;
  return {
    then<TResult1 = T, TResult2 = never>(
      onfulfilled?: (value: T) => TResult1 | PromiseLike<TResult1>,
      onrejected?: (reason: any) => TResult2 | PromiseLike<TResult2>,
    ): PromiseLike<TResult1 | TResult2> {
      // factory is called synchronously on first .then(); promise is cached for subsequent calls
      return (promise ??= Promise.resolve(factory())).then(onfulfilled, onrejected);
    },
  };
}

export { lazyThenable as lazyPromise };
export { lazyThenable as lazy };
