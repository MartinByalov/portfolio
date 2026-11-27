/*
 * Задача № 15: Сортиране на три числа
 * Нарежда три въведени реални числа във възходящ ред.
 */
using System;

class Program
{
    static void Main()
    {
        Console.Write("Първо число:  ");
        double a = double.Parse(Console.ReadLine());
        Console.Write("Второ число:  ");
        double b = double.Parse(Console.ReadLine());
        Console.Write("Трето число:  ");
        double c = double.Parse(Console.ReadLine());

        // Сортиране чрез размяна (bubble sort за 3 елемента)
        double temp;
        if (a > b) { temp = a; a = b; b = temp; }
        if (b > c) { temp = b; b = c; c = temp; }
        if (a > b) { temp = a; a = b; b = temp; }

        Console.WriteLine($"Наредено: {a}  {b}  {c}");
    }
}
