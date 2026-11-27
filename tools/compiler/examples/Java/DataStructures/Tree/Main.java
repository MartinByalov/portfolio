// Демонстрация на работа с двоично дърво за търсене (Binary Search Tree)
public class Main {
    public static void main(String[] args) {

        BinarySearchTree tree = new BinarySearchTree();

        // Добавяне на възли в дървото
        int[] values = {10, 5, 15, 2, 7, 12, 18};
        for (int value : values) {
            tree.add(value);
        }

        // Обхождане на дървото по трите начина
        System.out.print("Preorder: ");
        tree.preOrder();

        System.out.print("Inorder: ");
        tree.inOrder();

        System.out.print("Postorder: ");
        tree.postOrder();

        // Проверка за наличие на елементи
        System.out.println("Съдържа 7: " + tree.contains(7));
        System.out.println("Съдържа 99: " + tree.contains(99));

        // Премахване на възел с две деца (корена 10) и повторно обхождане
        tree.remove(10);
        System.out.print("Inorder след премахване на 10: ");
        tree.inOrder();
    }
}
