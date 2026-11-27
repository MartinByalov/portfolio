/*
 * Задача № 26: Отстъпка при пазаруване
 * Изчислява стъпаловидна отстъпка (0%, 5%, 10%, 15%) и крайната сума.
 */
using System;

class Program
{
    static void Main()
    {
        Console.Write("Обща сума на покупките: ");
        double suma = double.Parse(Console.ReadLine());
        while (suma <= 0)
        {
            Console.Write("Сумата трябва да е > 0: ");
            suma = double.Parse(Console.ReadLine());
        }

        // Определяне на процента отстъпка
        double procent;
        if      (suma > 200) procent = 0.15;
        else if (suma > 100) procent = 0.10;
        else if (suma > 50)  procent = 0.05;
        else                 procent = 0.00;

        double otstypka    = suma * procent;
        double krajnaSuma  = suma - otstypka;

        Console.WriteLine($"Отстъпка ({procent * 100}%): {otstypka:F2} лв.");
        Console.WriteLine($"Крайна сума          : {krajnaSuma:F2} лв.");
    }
}
