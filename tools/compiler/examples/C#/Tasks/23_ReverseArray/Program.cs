/*
 * Задача № 23: Обратен ред на масив
 * Извежда елементите на масив от N числа (2-10) в нормален и в обратен ред.
 */
using System;

class Program
{
    static void Main()
    {
        Console.Write("Брой елементи (2-10): ");
        int n = int.Parse(Console.ReadLine());
        while (n < 2 || n > 10)
        {
            Console.Write("N трябва да е между 2 и 10: ");
            n = int.Parse(Console.ReadLine());
        }

        int[] masiv = new int[n];
        for (int i = 0; i < n; i++)
        {
            Console.Write($"Елемент [{i}]: ");
            masiv[i] = int.Parse(Console.ReadLine());
        }

        // Нормален ред
        Console.Write("Нормален ред : ");
        for (int i = 0; i < n; i++)
            Console.Write(masiv[i] + " ");
        Console.WriteLine();

        // Обратен ред
        Console.Write("Обратен ред  : ");
        for (int i = n - 1; i >= 0; i--)
            Console.Write(masiv[i] + " ");
        Console.WriteLine();
    }
}
