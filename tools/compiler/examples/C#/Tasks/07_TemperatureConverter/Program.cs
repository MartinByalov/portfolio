/*
 * Задача № 7: Конвертиране на температура
 * Конвертира температура между Целзий и Фаренхайт чрез меню за избор.
 */
using System;

class Program
{
    static void Main()
    {
        Console.WriteLine("1 - Целзий към Фаренхайт");
        Console.WriteLine("2 - Фаренхайт към Целзий");
        Console.Write("Избор: ");
        int izbor = int.Parse(Console.ReadLine());

        if (izbor == 1)
        {
            // C -> F
            Console.Write("Въведете температура в Целзий: ");
            double C = double.Parse(Console.ReadLine());
            double F = C * 9.0 / 5.0 + 32;
            Console.WriteLine($"{C} C = {F:F2} F");
        }
        else if (izbor == 2)
        {
            // F -> C
            Console.Write("Въведете температура във Фаренхайт: ");
            double F = double.Parse(Console.ReadLine());
            double C = (F - 32) * 5.0 / 9.0;
            Console.WriteLine($"{F} F = {C:F2} C");
        }
        else
        {
            Console.WriteLine("Невалиден избор.");
        }
    }
}
