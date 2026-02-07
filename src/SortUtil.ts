import { ISortable } from "./ISortable";

export class SortUtil {
  collection: ISortable;

  constructor(collection: ISortable) {
    this.collection = collection;
  }

  sort(): void {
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
