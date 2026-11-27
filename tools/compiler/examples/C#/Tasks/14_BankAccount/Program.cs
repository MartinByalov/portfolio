/*
 * Задача № 14: Банкова сметка
 * Симулира операции с банкова сметка (депозит, теглене с проверка, баланс, изход).
 */
using System;

class Program
{
    static void Main()
    {
        Console.Write("Начален баланс: ");
        double balans = double.Parse(Console.ReadLine());
        while (balans < 0)
        {
            Console.Write("Балансът не може да е отрицателен: ");
            balans = double.Parse(Console.ReadLine());
        }

        int izbor = 0;

        // Главен цикъл с меню
        while (izbor != 4)
        {
            Console.WriteLine("\n1-Депозит  2-Теглене  3-Баланс  4-Изход");
            Console.Write("Избор: ");
            izbor = int.Parse(Console.ReadLine());

            if (izbor == 1)
            {
                // Депозит
                Console.Write("Сума за депозит: ");
                double suma = double.Parse(Console.ReadLine());
                if (suma > 0)
                {
                    balans += suma;
                    Console.WriteLine($"Нов баланс: {balans:F2} лв.");
                }
            }
            else if (izbor == 2)
            {
                // Теглене
                Console.Write("Сума за теглене: ");
                double suma = double.Parse(Console.ReadLine());
                if (suma > balans)
                    Console.WriteLine("Недостатъчен баланс!");
                else
                {
                    balans -= suma;
                    Console.WriteLine($"Нов баланс: {balans:F2} лв.");
                }
            }
            else if (izbor == 3)
            {
                Console.WriteLine($"Текущ баланс: {balans:F2} лв.");
            }
        }
    }
}
