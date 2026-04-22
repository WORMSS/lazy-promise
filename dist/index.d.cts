//#region src/index.d.ts
declare function lazyThenable<T>(factory: () => T | PromiseLike<T>): PromiseLike<T>;
//#endregion
export { lazyThenable as lazy, lazyThenable as lazyPromise, lazyThenable };