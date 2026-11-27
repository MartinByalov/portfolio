// Рекурсивно изчисляване и отпечатване на първите 15 числа на Фибоначи
public class Fibonacci {

	// Връща n-тото число на Фибоначи
	public static int fib(int n) {
		
		if(n <= 2) {
			return 1;
		}
		
		return fib(n - 1) + fib(n - 2);
	}
	
	public static void main(String[] args) {
		
		for(int i = 1; i <= 15; i++) {
			System.out.println(i + ": " + fib(i));
		}
		
	}
	
}
