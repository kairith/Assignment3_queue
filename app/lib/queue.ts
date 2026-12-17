export class Queue<T> {
  protected items: T[] = [];
    // define the FIFO enqueue
    enqueue(item: T): void {
        this.items.push(item);
    }

    // apply FIFO ( remove and return the first item in the queue)
    dequeue(): T | undefined {
        return this.items.shift();
    }
    // view the front item
    front(): T | undefined {
        return this.items[0];
    }
    // check the queue is empty
    isEmpty(): boolean {
        return this.items.length === 0;
    }
    size(): number {
        return this.items.length;
    }
    toArray(): T[] {
        return [...this.items];
    }

    clear(): void {
        this.items = [];
    }

    // show the items in the console
    print(): void {
        console.log(this.items);
    }
}

export class PriorityQueue<T> extends Queue<T> {
  constructor(private getPriority: (item: T) => number) {
    super();
  }

  // higher priority goes first, ties stay FIFO
  enqueue(item: T): void {
    const priority = this.getPriority(item);
    for (let i = 0; i < this.items.length; i++) {
      if (priority > this.getPriority(this.items[i])) {
        this.items.splice(i, 0, item); // insert at i, remove nothing
        return;
      }
    }
    this.items.push(item);
  }
}

export default Queue;
