declare function lazyThenable<T>(factory: () => T | PromiseLike<T>): PromiseLike<T>;

export { lazyThenable as lazy, lazyThenable as lazyPromise, lazyThenable };
