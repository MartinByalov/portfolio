// Демонстрация на работа със стек (LIFO - последен влязъл, пръв излязъл)
public class Main {
    public static void main(String[] args) {

        Stack stack = new Stack(0);

        // Добавяне на елементи в стека
        stack.push(10);
        stack.push(20);
        stack.push(30);

        System.out.println("Размер на стека: " + stack.getSize());
        System.out.println("Елемент на върха (peek): " + stack.peek());

        // Изваждане на елементите в обратен ред
        System.out.println("Изваждане на елементи (pop):");
        while (!stack.isEmpty()) {
            System.out.println("Изваден: " + stack.pop());
        }

        System.out.println("Стекът празен ли е? " + stack.isEmpty());
    }
}
