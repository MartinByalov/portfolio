// Възел на едносвързан списък
 class Node {

    int data;
    Node next;

    public Node(int data){

        this.data = data;
        this.next = null;

    }
}

// Реализация на едносвързан списък
class SinglyLinkedList{

    private Node head;

    // Добавя нов елемент в началото на списъка
    public void addFirst(int data){

        Node newNode = new Node(data);
        newNode.next = head;
        head = newNode;

    }

    // Добавя нов елемент в края на списъка
    public void addLast(int data){

        Node newNode = new Node(data);

        if(head == null){

            head = newNode;

        } else{

        Node current = head;

        while(current.next != null){

            current = current.next;
        }
        current.next = newNode;

        }
    }

    // Премахва първия елемент от списъка
    public void removeFirst(){

        if(head != null){
            head = head.next;
        }
    }

    // Премахва последния елемент от списъка
    public void removeLast(){

        if(head == null) return;

        if(head.next == null){
            head = null;
            return;
        }

        Node current = head;

        while(current.next.next != null){

            current = current.next;

        }

        current.next = null;
    }

    // Отпечатва всички елементи на списъка
    public void printList(){

        Node current = head;

        while (current != null){

        System.out.print(current.data + "-->");
            current = current.next;
        }
        System.out.println("null");

    }
}
