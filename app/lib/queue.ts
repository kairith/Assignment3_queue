export class Queue<T> {
  private items: T[] = [];
    // define the FIFO enqueue
    enqueue(item: T): void {
        this.items.push(item);
    }

    enqueuePriority(item: T, getPriority: (element: T) => number): void {
        const itemFirst = getPriority(item);
        let inserted = false;


        for(let i = 0; i < this.items.length; i++) {
            if(itemFirst > getPriority(this.items[i])) {
                this.items.splice(i, 0, item);// remove the item at index i and insert the new item at index i using splice
                inserted = true;
                break;
            }
        }

        if(!inserted) {
            this.items.push(item);
        }
    }
    // apply FIFO ( remove and return the first item in the queue)
    dequeue(): T | undefined {
        return this.items.shift();
    }
    // view the front item
    peek(): T | undefined {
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
}

export default Queue;