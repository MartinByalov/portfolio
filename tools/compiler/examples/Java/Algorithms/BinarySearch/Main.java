// Демонстрация на двоично търсене (Binary Search) в сортиран масив
public class Main {
    public static void main(String[] args) {
        int[] array = {2, 3, 4, 10, 40};

        // Търсене на числото 3 в сортирания масив
        System.out.print(binarySearch(array, 3));
    }

    // Връща индекса на target в сортирания масив или -1, ако липсва
    private static int binarySearch(int[] array, int target){

        int low = 0;
        int high = array.length - 1;

        // Докато показалците се срещнат
        while (low <= high){

            // Изчисляване на средния индекс и стойността му
            int mid = (low + high) / 2;
            int midNumber = array[mid];

            if(target == midNumber){
                return mid;
            }
            // Стесняване на интервала за търсене наляво или надясно
            if(target < midNumber){
                high = mid - 1;
            } else{
                low = mid + 1;
            }
        }

        return -1; // Не сме намерили търсената стойност
    }
}