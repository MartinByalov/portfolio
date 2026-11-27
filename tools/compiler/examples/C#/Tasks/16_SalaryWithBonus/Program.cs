/*
 * Задача № 16: Заплата с бонус за стаж
 * Изчислява брутна и нетна заплата с бонус за стаж (>5 г. -> 10%, >10 г. -> 20%) и 10% данък.
 */
using System;

class Program
{
    static void Main()
    {
        // Константа за данъка
        const double DANYK = 0.10;

        Console.Write("Основна заплата: ");
        double zaplata = double.Parse(Console.ReadLine());
        while (zaplata <= 0)
        {
            Console.Write("Заплатата трябва да е > 0: ");
            zaplata = double.Parse(Console.ReadLine());
        }

        Console.Write("Години трудов стаж: ");
        int staj = int.Parse(Console.ReadLine());
        while (staj < 0)
        {
            Console.Write("Стажът не може да е отрицателен: ");
            staj = int.Parse(Console.ReadLine());
        }

        // Определяне на бонуса
        double bonus = 0;
        if (staj > 10)      bonus = zaplata * 0.20;
        else if (staj > 5)  bonus = zaplata * 0.10;

        double bruto = zaplata + bonus;
        double danyk = bruto * DANYK;
        double neto  = bruto - danyk;

        Console.WriteLine($"Основна заплата : {zaplata:F2} лв.");
        Console.WriteLine($"Бонус           : {bonus:F2} лв.");
        Console.WriteLine($"Брутна заплата  : {bruto:F2} лв.");
        Console.WriteLine($"Данък (10%)     : {danyk:F2} лв.");
        Console.WriteLine($"Нетна заплата   : {neto:F2} лв.");
    }
}
