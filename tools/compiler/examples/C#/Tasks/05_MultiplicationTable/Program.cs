/*
 * Задача № 5: Таблица за умножение
 * Извежда таблицата за умножение (от 1 до 10) на въведено цяло число от 1 до 10.
 */
using System;

class Program
{
    static void Main()
    {
        // Въвеждане и валидация
        Console.Write("Въведете число (1-10): ");
        int n = int.Parse(Console.ReadLine());
        while (n < 1 || n > 10)
        {
            Console.Write("Числото трябва да е между 1 и 10: ");
            n = int.Parse(Console.ReadLine());
        }

        // Извеждане на таблицата
        Console.WriteLine($"Таблица за умножение на {n}:");
        for (int i = 1; i <= 10; i++)
        {
            Console.WriteLine($"{n} x {i} = {n * i}");
        }
    }
}
