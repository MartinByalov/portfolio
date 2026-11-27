/*
 * Задача № 24: Калкулатор с меню
 * Реализира калкулатор с меню за събиране, изваждане, умножение и деление (с проверка за 0).
 */
using System;

class Program
{
    static void Main()
    {
        int izbor = 0;

        while (izbor != 5)
        {
            Console.WriteLine("\n1-Събиране  2-Изваждане  3-Умножение  4-Деление  5-Изход");
            Console.Write("Избор: ");
            izbor = int.Parse(Console.ReadLine());

            if (izbor >= 1 && izbor <= 4)
            {
                Console.Write("A = ");
                double a = double.Parse(Console.ReadLine());
                Console.Write("B = ");
                double b = double.Parse(Console.ReadLine());

                if      (izbor == 1) Console.WriteLine($"Резултат: {a + b}");
                else if (izbor == 2) Console.WriteLine($"Резултат: {a - b}");
                else if (izbor == 3) Console.WriteLine($"Резултат: {a * b}");
                else if (izbor == 4)
                {
                    // Защита от деление на нула
                    if (b == 0)
                        Console.WriteLine("Грешка: деление на нула!");
                    else
                        Console.WriteLine($"Резултат: {a / b}");
                }
            }
        }
    }
}
