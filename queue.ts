export class Queue<T>{
    private queue : Array<T> = [];

    push(item : T) : void {
        this.queue.push(item);
    }
    top() : T | undefined {
         return this.queue.at(-1);
    }
    pop() : T | undefined {
         return this.queue.pop();
    }
    isEmpty() : boolean {
        return this.queue.length === 0;
    }

    get size() : number {
        return this.queue.length;
    }

    enqueue(item : T) : void{
        this.queue.push(item);
    }
    dequeue() : T | undefined{
        return this.queue.shift()
    }
    front() : T | undefined{
        return this.queue.at(0);
    }
}