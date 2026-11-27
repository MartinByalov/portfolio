/*
 * Задача № 3: Максимум от три числа
 * Намира най-голямото от три въведени реални числа чрез условни оператори.
 */
using System;

class Program
{
    static void Main()
    {
        // Въвеждане на трите числа
        Console.Write("Въведете първо число: ");
        double a = double.Parse(Console.ReadLine());
        Console.Write("Въведете второ число: ");
        double b = double.Parse(Console.ReadLine());
        Console.Write("Въведете трето число: ");
        double c = double.Parse(Console.ReadLine());

        // Намиране на максимума
        double max = a;
        if (b > max) max = b;
        if (c > max) max = c;

        Console.WriteLine($"Максималното число е: {max}");
    }
}
