// Демонстрация на работа с едносвързан списък
public class Main {
    public static void main(String[] args) {

        SinglyLinkedList list = new SinglyLinkedList();

        // Добавяне на елементи в края и отпечатване на списъка
        list.addLast(15);
        list.addLast(17);
        list.addLast(3);
        list.printList();

    }
}