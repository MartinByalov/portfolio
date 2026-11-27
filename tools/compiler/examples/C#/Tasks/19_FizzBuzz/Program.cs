/*
 * Задача № 19: FizzBuzz
 * Извежда числата от 1 до N, като за кратни на 3 изписва Fizz, на 5 -> Buzz, на 3 и 5 -> FizzBuzz.
 */
using System;

class Program
{
    static void Main()
    {
        Console.Write("Въведете N: ");
        int n = int.Parse(Console.ReadLine());
        while (n < 1)
        {
            Console.Write("N трябва да е > 0: ");
            n = int.Parse(Console.ReadLine());
        }

        for (int i = 1; i <= n; i++)
        {
            // Проверката за 3 и 5 трябва да е ПЪРВА
            if      (i % 3 == 0 && i % 5 == 0) Console.WriteLine("FizzBuzz");
            else if (i % 3 == 0)                Console.WriteLine("Fizz");
            else if (i % 5 == 0)                Console.WriteLine("Buzz");
            else                                Console.WriteLine(i);
        }
    }
}
