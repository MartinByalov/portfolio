/*
 * Задача № 12: Броене по знак
 * Брои колко от въведените N числа са положителни, отрицателни и нулеви.
 */
using System;

class Program
{
    static void Main()
    {
        Console.Write("Брой числа: ");
        int n = int.Parse(Console.ReadLine());

        int polojitelni = 0, otricatelni = 0, nulevi = 0;

        // Въвеждане и класифициране на числата
        for (int i = 1; i <= n; i++)
        {
            Console.Write($"Число {i}: ");
            int x = int.Parse(Console.ReadLine());

            if (x > 0)      polojitelni++;
            else if (x < 0) otricatelni++;
            else            nulevi++;
        }

        // Извеждане
        Console.WriteLine($"Положителни : {polojitelni}");
        Console.WriteLine($"Отрицателни : {otricatelni}");
        Console.WriteLine($"Нулеви      : {nulevi}");
    }
}
