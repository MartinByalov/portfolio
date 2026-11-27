/*
 * Задача № 9: Прости числа до N
 * Намира и извежда всички прости числа от 2 до N (N >= 2).
 */
using System;

class Program
{
    static void Main()
    {
        // Въвеждане и валидация
        Console.Write("Въведете N (>= 2): ");
        int n = int.Parse(Console.ReadLine());
        while (n < 2)
        {
            Console.Write("N трябва да е >= 2: ");
            n = int.Parse(Console.ReadLine());
        }

        Console.Write("Прости числа до " + n + ": ");

        // Проверка за всяко число от 2 до N
        for (int i = 2; i <= n; i++)
        {
            bool eProsto = true;
            for (int d = 2; d * d <= i; d++)
            {
                if (i % d == 0)
                {
                    eProsto = false;
                    break;
                }
            }
            if (eProsto)
                Console.Write(i + " ");
        }
        Console.WriteLine();
    }
}
