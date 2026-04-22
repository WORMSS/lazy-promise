Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
//#region src/index.ts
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
