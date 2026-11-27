/*
 * Задача № 29: Проста лихва
 * Изчислява проста лихва по депозит (Лихва = Главница * Процент / 100 * Години) и крайната сума.
 */
using System;

class Program
{
    static void Main()
    {
        Console.Write("Главница (лв.): ");
        double glavnica = double.Parse(Console.ReadLine());
        while (glavnica <= 0)
        {
            Console.Write("Главницата трябва да е > 0: ");
            glavnica = double.Parse(Console.ReadLine());
        }

        Console.Write("Годишен лихвен процент (%): ");
        double procent = double.Parse(Console.ReadLine());
        while (procent <= 0)
        {
            Console.Write("Процентът трябва да е > 0: ");
            procent = double.Parse(Console.ReadLine());
        }

        Console.Write("Период (години): ");
        int godini = int.Parse(Console.ReadLine());
        while (godini <= 0)
        {
            Console.Write("Периодът трябва да е > 0: ");
            godini = int.Parse(Console.ReadLine());
        }

        // Изчисляване на проста лихва
        double lihva    = glavnica * procent / 100 * godini;
        double krajna   = glavnica + lihva;

        Console.WriteLine($"Главница    : {glavnica:F2} лв.");
        Console.WriteLine($"Лихва       : {lihva:F2} лв.");
        Console.WriteLine($"Крайна сума : {krajna:F2} лв.");
    }
}
