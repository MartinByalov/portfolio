/*
 * Задача № 22: Електрическа сметка
 * Изчислява месечна сметка за ток по консумирани kWh, цена за kWh и фиксирана такса.
 */
using System;

class Program
{
    static void Main()
    {
        // Константи
        const double CENA_KWH    = 0.28; // лв. за kWh
        const double FIKSIRANA   = 5.00; // лв. фиксирана такса

        Console.Write("Въведете консумирани kWh: ");
        double kwh = double.Parse(Console.ReadLine());
        while (kwh < 0)
        {
            Console.Write("kWh не може да е отрицателно: ");
            kwh = double.Parse(Console.ReadLine());
        }

        double konsumacia = kwh * CENA_KWH;
        double obshto     = konsumacia + FIKSIRANA;

        Console.WriteLine($"Консумация ({kwh} kWh): {konsumacia:F2} лв.");
        Console.WriteLine($"Фиксирана такса      : {FIKSIRANA:F2} лв.");
        Console.WriteLine($"Обща сума            : {obshto:F2} лв.");
    }
}
