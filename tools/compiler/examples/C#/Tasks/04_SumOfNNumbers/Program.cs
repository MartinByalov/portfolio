/*
 * Задача № 4: Сбор от N числа
 * Изчислява сбора на N последователно въведени числа (N > 0).
 */
using System;

class Program
{
    static void Main()
    {
        // Въвеждане и валидация на N
        Console.Write("Въведете брой числа: ");
        int n = int.Parse(Console.ReadLine());
        while (n <= 0)
        {
            Console.Write("N трябва да е > 0. Опитайте отново: ");
            n = int.Parse(Console.ReadLine());
        }

        double sbor = 0;

        // Въвеждане на числата и натрупване на сбора
        for (int i = 1; i <= n; i++)
        {
            Console.Write($"Въведете число {i}: ");
            double chislo = double.Parse(Console.ReadLine());
            sbor += chislo;
        }

        Console.WriteLine($"Сборът на {n} числа е: {sbor}");
    }
}
