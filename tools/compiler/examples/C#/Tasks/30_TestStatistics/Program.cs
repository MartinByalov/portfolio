/*
 * Задача № 30: Статистика от тест
 * Анализира резултатите (0-100) на група от поне 5 ученици: среден резултат, макс, мин и преминали (>= 50).
 */
using System;

class Program
{
    static void Main()
    {
        // Въвеждане на брой ученици
        Console.Write("Брой ученици (мин. 5): ");
        int n = int.Parse(Console.ReadLine());
        while (n < 5)
        {
            Console.Write("Трябват поне 5 ученици: ");
            n = int.Parse(Console.ReadLine());
        }

        // Въвеждане на първия резултат
        Console.Write("Резултат на ученик 1 (0-100): ");
        int rezultat = int.Parse(Console.ReadLine());
        while (rezultat < 0 || rezultat > 100)
        {
            Console.Write("Резултатът трябва да е от 0 до 100: ");
            rezultat = int.Parse(Console.ReadLine());
        }

        int suma = rezultat;
        int max  = rezultat;
        int min  = rezultat;
        int preminali = (rezultat >= 50) ? 1 : 0;

        // Въвеждане на останалите резултати
        for (int i = 2; i <= n; i++)
        {
            Console.Write($"Резултат на ученик {i} (0-100): ");
            rezultat = int.Parse(Console.ReadLine());
            while (rezultat < 0 || rezultat > 100)
            {
                Console.Write("Резултатът трябва да е от 0 до 100: ");
                rezultat = int.Parse(Console.ReadLine());
            }

            suma += rezultat;
            if (rezultat > max) max = rezultat;
            if (rezultat < min) min = rezultat;
            if (rezultat >= 50) preminali++;
        }

        Console.WriteLine($"Среден резултат : {(double)suma / n:F2}");
        Console.WriteLine($"Максимален      : {max}");
        Console.WriteLine($"Минимален       : {min}");
        Console.WriteLine($"Преминали (>=50): {preminali} от {n}");
    }
}
