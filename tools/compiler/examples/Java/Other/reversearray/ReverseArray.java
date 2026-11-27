import java.util.Arrays;

// Обръща реда на елементите в масив в нов масив
public class ReverseArray {

	// Връща нов масив с елементите в обратен ред
	static int[] reverseArray(int[] array) {

		int n = array.length;
		int[] reversed = new int[n];

		for (int i = 0; i < n; i++) {

			reversed[n - 1 - i] = array[i];

		}

		return reversed;
	}

	// Отпечатва масива като форматиран списък
	static void printArray(int[] array) {

		System.out.println(Arrays.toString(array));

	}

	// Извеждане на оригиналния и обърнатия масив
	public static void main(String[] args) {

		int[] theArray = { 1, 2, 3, 4, 5, 6 };

		System.out.println("original array...");
		printArray(theArray);

		System.out.println("reversed array...");
		printArray(reverseArray(theArray));

	}
}
