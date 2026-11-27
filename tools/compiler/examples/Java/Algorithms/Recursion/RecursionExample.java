// Пример за рекурсивно изчисляване на числата на Фибоначи
public class RecursionExample {
    public static void main(String[] args) {

        int n = 10;
        System.out.println("Fibonacci(" + n + ") = " + fibonacci(n));
    }

    // Връща n-тото число на Фибоначи чрез рекурсия
    public static int fibonacci(int n){

        // Базов случай за n = 0 или n = 1
        if (n <= 1){
            return n;

        } else{
            return fibonacci(n - 1) + fibonacci(n - 2);
        }
    }
}