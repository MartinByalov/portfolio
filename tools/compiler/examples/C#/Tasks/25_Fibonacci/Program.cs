/*
 * Задача № 25: Редица на Фибоначи
 * Извежда първите N члена (1-20) от редицата на Фибоначи.
 */
using System;

class Program
{
    static void Main()
    {
        Console.Write("Брой членове (1-20): ");
        int n = int.Parse(Console.ReadLine());
        while (n < 1 || n > 20)
        {
            Console.Write("N трябва да е между 1 и 20: ");
            n = int.Parse(Console.ReadLine());
        }

        long a = 1, b = 1;

        Console.Write("Фибоначи: ");

        if (n >= 1) Console.Write(a);
        if (n >= 2) Console.Write(" " + b);

        // Генериране на останалите членове
        for (int i = 3; i <= n; i++)
        {
            long sledvasht = a + b;
            Console.Write(" " + sledvasht);
            a = b;
            b = sledvasht;
        }
        Console.WriteLine();
    }
}
