import java.util.Scanner;

// Проверява дали въведено число е просто
public class PrimeNumber {

	// Връща true, ако числото се дели само на 1 и на себе си
	public static boolean isPrime(int number) {

		if (number <= 1) {

			return false;

		}

		// Проверка за делители до корен квадратен от числото
		for (int i = 2; i < Math.sqrt(number); i++) {

			if (number % i == 0) {
				return false;
			}
		}
		return true;
	}

	public static void main(String[] args) {

		Scanner input = new Scanner(System.in);

		// Четене на число от стандартния вход
		System.out.println("Enter a number: ");

		int n = input.nextInt();

		input.close();

		if (isPrime(n)) {

			System.out.println(n + " is a prime number.");
		} else {

			System.out.println(n + " isn't a prime number.");
		}

	}

}
