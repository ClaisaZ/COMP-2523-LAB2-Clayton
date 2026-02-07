import { ISortable } from "./ISortable";
import { SortUtil } from "./SortUtil";

class Node {
  next: Node | null = null;
  data: number;
  constructor(data: number) {
    this.data = data;
  }
}

export class LinkedListGroup implements ISortable {
  head: Node | null = null;

  // Create Node out of data and attach to end of list
  add(data: number): void {
    const node = new Node(data);
    if (!this.head) {
      this.head = node;
      return;
    }

    let tail = this.head;
    while (tail.next) {
      tail = tail.next;
    }
    tail.next = node;
  }

  // Should return number of Nodes in List
  get length(): number {
    
    // Let's make a counter that keeps track of how many nodes we have
    let counter = 0;

    let node = this.head; // assign the first node

    while (node) { // using a while loop is more efficient here since we can keep running till we hit the end

        counter ++;

        node = node.next
    }

    return counter;
  }

 // Convenience method that returns a Node at a given index
  at(index: number): Node {
    if (!this.head) {
      throw new Error("Error: Index out of bounds");
    }
    let counter = 0;
    let node: Node | null = this.head;
    while (node) {
      if (counter === index) {
        return node;
      }
      counter++;
      node = node.next;
    }
    throw new Error("Error: Index out of bounds");
  }

  compare(leftPos: number, rightPos: number): boolean {
    // first lets add a validataion to check for empty lists    
    if(!this.head) {
        throw new Error("Error...empty list...")
    }

    // now we can get the nodes in both position the left and right
    const leftNode = this.at(leftPos);
    const rightNode = this.at(rightPos);

    return leftNode.data > rightNode.data 
    // This line is a bit confusing, does it depend on how your code works? since i assume we want smaller numbers on left(starting) but what if we want bigger numbers on the left?
    // so is it saying if left is larger than right it returns a boolean(true) so it goes with the swap? if its false it doesnt swap?

  }

  swap(leftPos: number, rightPos: number): void {
    if(!this.head){
        throw new Error("Error...empty list...")
    }

    const leftNode = this.at(leftPos);
    const rightNode = this.at(rightPos);

    // this part is very cool i found...
     const temp = leftNode.data // we temporary store the variable so we don't lose it

     leftNode.data = rightNode.data // THEN we store the right node into the left node...

     // THEN we store back the left node data that is in temp, back into the leftnode... i don't know why but that was kind of awesome... It feels so simple yet...cool
    rightNode.data = temp

  }

  print(): void {
    if (!this.head) {
      return;
    }
    let node: Node | null = this.head;
    while (node) {
      console.log(node.data);
      node = node.next;
    }
  }
}


const list = new LinkedListGroup();
list.add(10);
list.add(4);
list.add(7);
list.add(808);
list.add(-7);
list.print();

const sorter = new SortUtil(list)
console.log("Sorting(Low-High):")
sorter.sort();
list.print();

