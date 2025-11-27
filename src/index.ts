export function lazyThenable<T>(factory: () => T | PromiseLike<T>): PromiseLike<T> {
  let promise: Promise<T>;
  return {
    then<TResult1 = T, TResult2 = never>(
      onfulfilled?: (value: T) => TResult1 | PromiseLike<TResult1>,
      onrejected?: (reason: any) => TResult2 | PromiseLike<TResult2>,
    ): PromiseLike<TResult1 | TResult2> {
      return (promise ??= Promise.resolve(factory())).then(onfulfilled, onrejected);
    },
  };
}

export { lazyThenable as lazyPromise };
export { lazyThenable as lazy };
