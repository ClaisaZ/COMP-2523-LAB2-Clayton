"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SortUtil = void 0;
class SortUtil {
    constructor(collection) {
        this.collection = collection;
    }
    sort() {
        const { length } = this.collection;
        let isSorted = false;
        let lastUnsorted = length - 1;
        while (!isSorted) {
            isSorted = true;
            for (let i = 0; i < lastUnsorted; i++) {
                // Ask the collection if these are in wrong order
                if (this.collection.compare(i, i + 1)) {
                    // If yes, swap them
                    this.collection.swap(i, i + 1);
                    isSorted = false;
                }
            }
            lastUnsorted--;
        }
    }
}
exports.SortUtil = SortUtil;
//# sourceMappingURL=SortUtil.js.map