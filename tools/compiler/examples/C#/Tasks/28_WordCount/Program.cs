/*
 * Задача № 28: Брой думи в изречение
 * Проверява за празен вход и извежда броя на думите и символите в изречение.
 */
using System;

class Program
{
    static void Main()
    {
        Console.Write("Въведете изречение: ");
        string izrechenie = Console.ReadLine();

        // Проверка за празен вход
        if (string.IsNullOrWhiteSpace(izrechenie))
        {
            Console.WriteLine("Не е въведено изречение!");
            return;
        }

        // Разделяне по интервали и броене
        string[] dumi = izrechenie.Trim().Split(
            new char[]{' '}, StringSplitOptions.RemoveEmptyEntries);

        Console.WriteLine($"Брой думи  : {dumi.Length}");
        Console.WriteLine($"Брой символи: {izrechenie.Length}");
    }
}
