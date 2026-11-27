import java.util.Random;

// Демонстрация на алгоритъма за сортиране по метода на мехурчето (Bubble Sort)
public class Main {
    public static void main(String[] args) {

        Random random = new Random();

        // Създаване и запълване на масив с 10 случайни числа от 0 до 999
        int[] array = new int[10];

        for (int i = 0; i < array.length; i++) {

            array[i] = random.nextInt(1000);

        }

        printArray(array);
        bubbleSort(array);
        printArray(array);
    }

    // Сортира масива във възходящ ред чрез сравняване и размяна на съседни елементи
    public static void bubbleSort(int[] array) {

        for(int i = 0; i < array.length - 1; i++){

            for(int j = 1; j < array.length - i; j++){
                if(array[j - 1] > array[j]){
                    int temp = array[j - 1];
                    array[j - 1] = array[j];
                    array[j] = temp;
                }
            }

        }
    }

    // Отпечатва елементите на масива на един ред
    public static void printArray(int[] array) {

        for (int i : array) {

            System.out.print(i + " ");

        }
        System.out.println();
    }
}