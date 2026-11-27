/*
 * Задача № 17: Проверка на парола
 * Проверява дали въведена парола има поне 8 символа и съдържа поне една цифра.
 */
using System;

class Program
{
    static void Main()
    {
        Console.Write("Въведете парола: ");
        string parola = Console.ReadLine();

        // Проверка на дължина
        if (parola.Length < 8)
        {
            Console.WriteLine("Паролата трябва да е поне 8 символа!");
            return;
        }

        // Проверка за наличие на цифра
        bool imaCifra = false;
        foreach (char c in parola)
        {
            if (char.IsDigit(c))
            {
                imaCifra = true;
                break;
            }
        }

        if (!imaCifra)
            Console.WriteLine("Паролата трябва да съдържа поне една цифра!");
        else
            Console.WriteLine("Паролата е валидна.");
    }
}
