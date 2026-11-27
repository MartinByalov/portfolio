// Демонстрация на работа с двойно свързан списък
public class Main {
    public static void main(String[] args) {

        DoublyLinkedList list = new DoublyLinkedList();

        // Добавяне на елементи в началото и в края
        list.addFirst(15);
        list.addFirst(16);
        list.addLast(14);

        list.printList();
    }
}