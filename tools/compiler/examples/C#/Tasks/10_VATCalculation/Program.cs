/*
 * Задача № 10: Изчисляване на ДДС
 * Изчислява ДДС (20%) и крайната цена с ДДС за въведена сума > 0.
 */
using System;

class Program
{
    static void Main()
    {
        // Константа за ДДС ставка
        const double DDS_STAVKA = 0.20;

        // Въвеждане и валидация
        Console.Write("Въведете цена без ДДС: ");
        double cena = double.Parse(Console.ReadLine());
        while (cena <= 0)
        {
            Console.Write("Цената трябва да е > 0: ");
            cena = double.Parse(Console.ReadLine());
        }

        // Изчисления
        double dds = cena * DDS_STAVKA;
        double krajnaCena = cena + dds;

        // Извеждане
        Console.WriteLine($"Цена без ДДС : {cena:F2} лв.");
        Console.WriteLine($"ДДС (20%)    : {dds:F2} лв.");
        Console.WriteLine($"Цена с ДДС   : {krajnaCena:F2} лв.");
    }
}
