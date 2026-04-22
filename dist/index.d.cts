//#region src/index.d.ts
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
declare function lazyThenable<T>(factory: () => T | PromiseLike<T>): PromiseLike<T>;
//#endregion
export { lazyThenable as lazy, lazyThenable as lazyPromise, lazyThenable };