using System;
using System.Collections.Generic;

namespace KeyboardOrchestra
{
    // Демонстрация на рекурсивно изчисляване на честотите (Hz) за виртуално пиано
    class Program
    {
        // Речник, който съхранява виртуалния код на клавиша и съответната му честота в Hz
        static Dictionary<int, double> PianoKeys = new Dictionary<int, double>();

        static void Main(string[] args)
        {
            Console.OutputEncoding = System.Text.Encoding.UTF8;

            // Кодове на клавишите от клавиатурата (цифри 1-0 и букви Q-M)
            int[] vKeys = {
                0x31, 0x32, 0x33, 0x34, 0x35, 0x36, 0x37, 0x38, 0x39, 0x30,
                0x51, 0x57, 0x45, 0x52, 0x54, 0x59, 0x55, 0x49, 0x4F, 0x50,
                0x41, 0x53, 0x44, 0x46, 0x47, 0x48, 0x4A, 0x4B, 0x4C,
                0x5A, 0x58, 0x43, 0x56, 0x42, 0x4E, 0x4D
            };

            // Рекурсивно запълване на честотите, започвайки от индекс 0 (C2 = 65.41 Hz)
            InitializeFullVirtualPianoRecursive(vKeys, 0);

            Console.WriteLine("==================================================");
            Console.WriteLine("    RECURSIVE PIANO ENGINE (Честотна таблица)     ");
            Console.WriteLine("==================================================");

            string[] noteNames = { "C", "D", "E", "F", "G", "A", "B" };

            for (int i = 0; i < vKeys.Length; i++)
            {
                int key = vKeys[i];
                int octave = 2 + (i / 7);
                string note = noteNames[i % 7] + octave;
                Console.WriteLine($"Клавиш '{(char)key}' -> Нота {note,-4} | Честота: {PianoKeys[key]:F2} Hz");
            }

            // Примерна последователност (До мажор: C, E, G)
            Console.WriteLine("\nПримерна последователност (акорд До мажор):");
            int[] sampleChord = { vKeys[0], vKeys[2], vKeys[4] };
            foreach (int key in sampleChord)
            {
                Console.WriteLine($"Звучи клавиш '{(char)key}' -> {PianoKeys[key]:F2} Hz");
            }
        }

        // Рекурсивно изчислява честотата на всеки клавиш по формулата за равномерна темперация
        static void InitializeFullVirtualPianoRecursive(int[] keys, int index)
        {
            if (index >= keys.Length) return;

            double baseFreq = 65.41; // Основна честота (C2)
            int[] intervals = { 0, 2, 4, 5, 7, 9, 11 }; // Полутонове в мажорна гама

            int octave = index / 7;
            int step = index % 7;
            int semitones = (octave * 12) + intervals[step];

            double freq = baseFreq * Math.Pow(2, semitones / 12.0);

            if (!PianoKeys.ContainsKey(keys[index]))
            {
                PianoKeys.Add(keys[index], freq);
            }

            // Рекурсивно преминаване към следващия клавиш
            InitializeFullVirtualPianoRecursive(keys, index + 1);
        }
    }
}
