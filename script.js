// Node class
class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}
// Singly Linked List class
class LinkedList {
    constructor() {
        this.head = null;
        this.length = 0;
    }

    // Insert at Head
    insertAtHead(data) {
        let newNode = new Node(data);
        newNode.next = this.head;
        this.head = newNode;
        this.length++;
    }

    // Insert at Tail
    insertAtTail(data) {
        let newNode = new Node(data);
        if (this.head === null) {
            this.head = newNode;
        } else {
            let current = this.head;
            while (current.next !== null) {
                current = current.next;
            }
            current.next = newNode;
        }
        this.length++;
    }

    // Insert at Position (1-based index)
    insertAtPosition(data, pos) {
        if (pos < 1 || pos > this.length + 1) {
            console.log("Invalid Position");
            return;
        }

        if (pos === 1) {
            this.insertAtHead(data);
            return;
        }

        if (pos === this.length + 1) {
            this.insertAtTail(data);
            return;
        }

        let newNode = new Node(data);
        let current = this.head;
        let count = 1;

        while (count < pos - 1) {
            current = current.next;
            count++;
        }

        newNode.next = current.next;
        current.next = newNode;
        this.length++;
    }

    // Print the linked list
    printList() {
        let current = this.head;
        let result = "";
        while (current !== null) {
            result += current.data + " -> ";
            current = current.next;
        }
        result += "null";
        console.log(result);
    }
}

// Example usage
let list = new LinkedList();

list.insertAtHead(10);
list.printList();

list.insertAtTail(20);
list.printList(); 
list.insertAtPosition(15, 2);
list.printList(); 

list.insertAtPosition(5, 1);
list.printList(); 

list.insertAtPosition(25, 5);
list.printList(); 

list.insertAtPosition(100, 10); 
