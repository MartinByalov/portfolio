/*
 * Задача № 21: Броене на срещания в масив
 * Брои колко пъти търсено число се среща в масив от 10 цели числа.
 */
using System;

class Program
{
    static void Main()
    {
        int[] masiv = new int[10];

        // Въвеждане
        for (int i = 0; i < 10; i++)
        {
            Console.Write($"masiv[{i}] = ");
            masiv[i] = int.Parse(Console.ReadLine());
        }

        Console.Write("Търсено число: ");
        int tarseno = int.Parse(Console.ReadLine());

        // Броене на срещанията
        int broi = 0;
        for (int i = 0; i < 10; i++)
        {
            if (masiv[i] == tarseno)
                broi++;
        }

        Console.WriteLine($"Числото {tarseno} се среща {broi} пъти.");
    }
}
