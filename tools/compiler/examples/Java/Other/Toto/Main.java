import java.util.List;
import java.util.Set;

// Демонстрация на генериране на фишове и проверка за печалби в Тото 5 от 35
public class Main {
    public static void main(String[] args) {

        int drawNumber = 12;
        int drawYear = 2023;

        // Генериране на печелившите 5 числа и 10 000 случайни фиша
        Set<Integer> winningNumbers = TotoGenerator.generateUniqueRandomNumbers(5);
        List<Toto_5_35> tickets = TotoGenerator.generateRandomTickets(drawNumber, drawYear);

        System.out.println("Тираж: " + drawNumber + " / " + drawYear);
        System.out.println("Печеливши числа: " + winningNumbers);
        System.out.println("Общо генерирани фишове: " + tickets.size());

        // Отпечатване на първите 5 фиша за пример
        System.out.println("\nПървите 5 фиша:");
        for (int i = 0; i < 5; i++) {
            System.out.println(tickets.get(i));
        }

        // Преброяване на фишовете с 3, 4 и 5 познати числа
        int match3 = 0;
        int match4 = 0;
        int match5 = 0;

        for (Toto_5_35 ticket : tickets) {
            int matches = 0;
            for (int num : ticket.getNumbers()) {
                if (winningNumbers.contains(num)) {
                    matches++;
                }
            }
            if (matches == 3) match3++;
            else if (matches == 4) match4++;
            else if (matches == 5) match5++;
        }

        System.out.println("\nРезултати от тиража:");
        System.out.println("Тройки: " + match3);
        System.out.println("Четворки: " + match4);
        System.out.println("Петици: " + match5);
    }
}
