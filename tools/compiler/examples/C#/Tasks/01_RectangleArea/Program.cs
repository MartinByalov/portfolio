/*
 * Задача № 1: Площ и периметър на правоъгълник
 * Изчислява площта (P = дължина * ширина) и периметъра (O = 2 * (дължина + ширина))
 * при положителни реални числа за дължина и ширина.
 */
using System;

class Program
{
    static void Main()
    {
        double duljina, shirina;

        // Въвеждане и валидация на дължина
        Console.Write("Въведете дължина: ");
        duljina = double.Parse(Console.ReadLine());
        while (duljina <= 0)
        {
            Console.Write("Невалидна стойност! Въведете дължина > 0: ");
            duljina = double.Parse(Console.ReadLine());
        }

        // Въвеждане и валидация на ширина
        Console.Write("Въведете ширина: ");
        shirina = double.Parse(Console.ReadLine());
        while (shirina <= 0)
        {
            Console.Write("Невалидна стойност! Въведете ширина > 0: ");
            shirina = double.Parse(Console.ReadLine());
        }

        // Изчисления
        double plosht = duljina * shirina;
        double perimetar = 2 * (duljina + shirina);

        // Извеждане на резултатите
        Console.WriteLine($"Площ     = {plosht}");
        Console.WriteLine($"Периметър = {perimetar}");
    }
}
