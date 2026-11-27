/*
 * Задача № 2: Четно или нечетно число
 * Проверява дали въведено цяло число е четно или нечетно чрез остатък при деление на 2.
 */
using System;

class Program
{
    static void Main()
    {
        // Въвеждане на цяло число
        Console.Write("Въведете цяло число: ");
        int n = int.Parse(Console.ReadLine());

        // Проверка с оператор %
        if (n % 2 == 0)
            Console.WriteLine($"{n} е четно число.");
        else
            Console.WriteLine($"{n} е нечетно число.");
    }
}
