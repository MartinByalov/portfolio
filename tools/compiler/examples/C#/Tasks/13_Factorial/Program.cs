/*
 * Задача № 13: Факториел
 * Изчислява N! чрез цикъл за цяло число N в интервала [0; 12].
 */
using System;

class Program
{
    static void Main()
    {
        // Въвеждане и валидация
        Console.Write("Въведете N (0-12): ");
        int n = int.Parse(Console.ReadLine());
        while (n < 0 || n > 12)
        {
            Console.Write("N трябва да е между 0 и 12: ");
            n = int.Parse(Console.ReadLine());
        }

        // Изчисляване на факториела
        long faktorial = 1;
        for (int i = 1; i <= n; i++)
        {
            faktorial *= i;
        }

        Console.WriteLine($"{n}! = {faktorial}");
    }
}
