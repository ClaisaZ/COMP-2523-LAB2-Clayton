import { ISortable } from "./ISortable";
declare class Node {
    next: Node | null;
    data: number;
    constructor(data: number);
}
export declare class LinkedListGroup implements ISortable {
    head: Node | null;
    add(data: number): void;
    get length(): number;
    at(index: number): Node;
    compare(leftPos: number, rightPos: number): boolean;
    swap(leftPos: number, rightPos: number): void;
    print(): void;
}
export {};
//# sourceMappingURL=index.d.ts.map