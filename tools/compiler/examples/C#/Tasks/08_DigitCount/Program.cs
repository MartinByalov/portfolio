/*
 * Задача № 8: Брой цифри в число
 * Брои колко цифри съдържа въведено положително цяло число чрез деление на 10.
 */
using System;

class Program
{
    static void Main()
    {
        // Въвеждане и валидация
        Console.Write("Въведете положително цяло число: ");
        int n = int.Parse(Console.ReadLine());
        while (n <= 0)
        {
            Console.Write("Числото трябва да е > 0: ");
            n = int.Parse(Console.ReadLine());
        }

        // Броене на цифрите
        int broi = 0;
        int temp = n;
        while (temp > 0)
        {
            broi++;
            temp /= 10;
        }

        Console.WriteLine($"Числото {n} има {broi} цифри.");
    }
}
