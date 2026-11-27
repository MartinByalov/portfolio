/*
 * Задача № 27: Матрица 3x3 и диагонал
 * Попълва матрица 3x3, извежда я таблично и изчислява сумата по главния диагонал.
 */
using System;

class Program
{
    static void Main()
    {
        int[,] m = new int[3, 3];

        // Въвеждане с вложен цикъл
        for (int red = 0; red < 3; red++)
        {
            for (int kol = 0; kol < 3; kol++)
            {
                Console.Write($"m[{red},{kol}] = ");
                m[red, kol] = int.Parse(Console.ReadLine());
            }
        }

        // Извеждане на матрицата
        Console.WriteLine("\nМатрица:");
        for (int red = 0; red < 3; red++)
        {
            for (int kol = 0; kol < 3; kol++)
                Console.Write($"{m[red, kol],5}");
            Console.WriteLine();
        }

        // Сума по главния диагонал (red == kol)
        int sumaDiagonal = 0;
        for (int i = 0; i < 3; i++)
            sumaDiagonal += m[i, i];

        Console.WriteLine($"Сума по главния диагонал: {sumaDiagonal}");
    }
}
