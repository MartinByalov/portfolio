/*
 * Задача № 20: Сума на четните елементи на масив
 * Сумира само четните елементи от въведен масив с 8 цели числа.
 */
using System;

class Program
{
    static void Main()
    {
        int[] masiv = new int[8];

        // Въвеждане на елементите
        for (int i = 0; i < 8; i++)
        {
            Console.Write($"masiv[{i}] = ");
            masiv[i] = int.Parse(Console.ReadLine());
        }

        // Извеждане на масива
        Console.Write("Масив: ");
        for (int i = 0; i < 8; i++)
            Console.Write(masiv[i] + " ");
        Console.WriteLine();

        // Сумиране на четните елементи
        int suma = 0;
        for (int i = 0; i < 8; i++)
        {
            if (masiv[i] % 2 == 0)
                suma += masiv[i];
        }

        Console.WriteLine($"Сума на четните елементи: {suma}");
    }
}
