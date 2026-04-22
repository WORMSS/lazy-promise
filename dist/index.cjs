Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
//#region src/index.ts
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
function lazyThenable(factory) {
	let promise;
	return { then(onfulfilled, onrejected) {
		return (promise ??= Promise.resolve(factory())).then(onfulfilled, onrejected);
	} };
}
//#endregion
exports.lazy = lazyThenable;
exports.lazyPromise = lazyThenable;
exports.lazyThenable = lazyThenable;
