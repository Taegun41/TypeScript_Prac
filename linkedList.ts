class Node<T> {
    public data : T;
    public prev : Node<T> | null = null;
    public next : Node<T> | null = null;
    
    constructor(data: T){
        this.data = data;
    }
}

export class LinkedList<T>{
    private head: Node<T> | null = null;
    private tail: Node<T> | null = null;
    private _size: number = 0;
    
    public append(data : T) : void {
        const newNode = new Node(data);

        if(!this.head){
            this.head = newNode;
            this.tail = newNode;
        } else{
            this.tail.next = newNode;
            newNode.prev = this.tail;
            this.tail = newNode;
        }
        this._size++;
    }
    
    public delete(data : T) : void{
        let currentNode = this.head;

        while (currentNode && currentNode.data != data){
            currentNode = currentNode.next;
        }
        //조건을 만족하는 node가 있을 때
        if(currentNode){
            const prevNode = currentNode.prev;
            const nextNode = currentNode.next;
            //currentNode가 head가 아닐 때
            if(prevNode){
                prevNode.next = nextNode;
            } else{
                this.head = nextNode;
            }

            if(nextNode){
                nextNode.prev = prevNode;
            } else{
                this.tail = prevNode;
            }
            this._size--;
        }

    }
    
    public printList() : readonly T[] {
        let currentNode = this.head;
        let list : T[] = [];
        while(currentNode != null){
            list.push(currentNode.data);
            currentNode = currentNode.next;
        }
        return list;
    }

    public printListReverse() : readonly T[] {
        let currentNode = this.tail;;
        let list : T[] = [];
        while(currentNode != null){
            list.push(currentNode.data);
            currentNode = currentNode.prev;
        }
        return list;
    }

    public size() : number{
        return this._size;
    }
    public search(data : T) : number | null{
        let currentNode = this.head;
        let place = 1;
        while(currentNode != null){
            if (currentNode.data === data) {
                return place;
            }
            currentNode = currentNode.next;
            place++;
        }
        return null;
    }
    
    public getFirst() : T | null {
        if (this.head === null){
            return null;
        } else {
            return this.head.data;
        }
    }
    public getLast() : T | null {
        if (this.tail === null){
            return null;
        }else{
            return this.tail.data;
        }
    }
    
}