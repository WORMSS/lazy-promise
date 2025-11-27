// src/index.ts
function lazyThenable(factory) {
  let promise;
  return {
    then(onfulfilled, onrejected) {
      return (promise ??= Promise.resolve(factory())).then(onfulfilled, onrejected);
    }
  };
}
export {
  lazyThenable as lazy,
  lazyThenable as lazyPromise,
  lazyThenable
};
