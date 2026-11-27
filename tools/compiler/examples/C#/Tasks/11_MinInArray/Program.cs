/*
 * Задача № 11: Минимален елемент в масив
 * Намира минималния елемент и индекса му в масив от N цели числа (N >= 3).
 */
using System;

class Program
{
    static void Main()
    {
        // Въвеждане на брой елементи
        Console.Write("Брой елементи (поне 3): ");
        int n = int.Parse(Console.ReadLine());
        while (n < 3)
        {
            Console.Write("Трябват поне 3 елемента: ");
            n = int.Parse(Console.ReadLine());
        }

        // Попълване на масива
        int[] masiv = new int[n];
        for (int i = 0; i < n; i++)
        {
            Console.Write($"Елемент [{i}]: ");
            masiv[i] = int.Parse(Console.ReadLine());
        }

        // Намиране на минимума
        int min = masiv[0];
        int minIndeks = 0;
        for (int i = 1; i < n; i++)
        {
            if (masiv[i] < min)
            {
                min = masiv[i];
                minIndeks = i;
            }
        }

        Console.WriteLine($"Минимален елемент: {min} (на позиция {minIndeks})");
    }
}
