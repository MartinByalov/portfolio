/*
 * Задача № 6: Средна оценка
 * Изчислява средна оценка на ученик по въведен брой предмети и оценки (от 2 до 6).
 */
using System;

class Program
{
    static void Main()
    {
        // Въвеждане на брой предмети
        Console.Write("Брой предмети: ");
        int broi = int.Parse(Console.ReadLine());
        while (broi < 1)
        {
            Console.Write("Трябва поне 1 предмет: ");
            broi = int.Parse(Console.ReadLine());
        }

        double sbor = 0;

        // Въвеждане на оценките с валидация
        for (int i = 1; i <= broi; i++)
        {
            Console.Write($"Оценка по предмет {i} (2-6): ");
            int ocenka = int.Parse(Console.ReadLine());
            while (ocenka < 2 || ocenka > 6)
            {
                Console.Write("Невалидна оценка! Въведете число от 2 до 6: ");
                ocenka = int.Parse(Console.ReadLine());
            }
            sbor += ocenka;
        }

        double sredno = sbor / broi;
        Console.WriteLine($"Среден успех: {sredno:F2}");
    }
}
