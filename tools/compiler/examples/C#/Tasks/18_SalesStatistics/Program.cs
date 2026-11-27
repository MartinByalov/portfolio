/*
 * Задача № 18: Статистика на продажби
 * Изчислява обща сума, средна стойност, максимум и минимум за N продажби.
 */
using System;

class Program
{
    static void Main()
    {
        Console.Write("Брой продажби: ");
        int n = int.Parse(Console.ReadLine());
        while (n < 1)
        {
            Console.Write("Трябва поне 1 продажба: ");
            n = int.Parse(Console.ReadLine());
        }

        Console.Write("Продажба 1: ");
        double stojnost = double.Parse(Console.ReadLine());
        while (stojnost <= 0)
        {
            Console.Write("Стойността трябва да е > 0: ");
            stojnost = double.Parse(Console.ReadLine());
        }

        double suma = stojnost;
        double max  = stojnost;
        double min  = stojnost;

        // Обработка на останалите продажби
        for (int i = 2; i <= n; i++)
        {
            Console.Write($"Продажба {i}: ");
            stojnost = double.Parse(Console.ReadLine());
            while (stojnost <= 0)
            {
                Console.Write("Стойността трябва да е > 0: ");
                stojnost = double.Parse(Console.ReadLine());
            }
            suma += stojnost;
            if (stojnost > max) max = stojnost;
            if (stojnost < min) min = stojnost;
        }

        Console.WriteLine($"Обща сума    : {suma:F2} лв.");
        Console.WriteLine($"Средна стойн.: {suma / n:F2} лв.");
        Console.WriteLine($"Максимална   : {max:F2} лв.");
        Console.WriteLine($"Минимална    : {min:F2} лв.");
    }
}
