/**
 * @title Tower of Hanoi
 * @description "Tower of Hanoi is a mathematical game or puzzle.
 * It consists of three rods and a number of disks of different sizes,
 * which can slide onto any rod. The puzzle starts with the disks in a neat stack
 * in ascending order of size on one rod, the smallest at the top.
 * The objective of the puzzle is to move the entire stack to another rod,
 * obeying the following simple rules: 
 * (1) Only one disk can be moved at a time;
 * (2) Each move consists of taking the upper disk from one of the stacks 
 * and placing it on top of another stack or on an empty rod;
 * (3) No disk may be placed on top of a smaller disk." - Wikipedia
 * @author Martin Byalov / FN: 50438
 *
 */

import java.util.ArrayList;

// Решава пъзела Ханойски кули рекурсивно и визуализира ходовете
public class TowerOfHanoi {

	public static int n; // брой дискове
	public static ArrayList<Integer> left = new ArrayList<Integer>();
	public static ArrayList<Integer> middle = new ArrayList<Integer>();
	public static ArrayList<Integer> right = new ArrayList<Integer>();

	public static ArrayList<String> solution = new ArrayList<String>();

	// Инициализира началния стълб с n диска и стартира преместването
	public static void tower(int n) {

		for (int i = n; i > 0; i--) {
			left.add(i);
		}
		output();

		move(n, left, middle, right);
	}

	// Премахва и връща най-горния диск от даден стълб
	public static int pop(ArrayList<Integer> list) {

		int disk = list.remove((list.size() - 1));
		return disk;
	}

	// Поставя диск най-отгоре на даден стълб
	public static void push(int value, ArrayList<Integer> list) {
		list.add(value);
	}

	// Рекурсивно премества n диска от стълб a към стълб c чрез помощен b
	public static void move(int n, ArrayList<Integer> a, ArrayList<Integer> b, ArrayList<Integer> c) {
		if (n > 0) {
			move(n - 1, a, c, b);
			int disk = pop(a);
			push(disk, c);
			output();
			move(n - 1, b, a, c);
		}
	}

	// Записва текущото визуално състояние на трите стълба
	public static void output() {

		String output = "";

		output += "   A   |   B   |   C\n----------------------\n";

		for (int i = n - 1; i >= 0; i--)

		{
			String leftPole = " ", middlePole = " ", rightPole = " ";

			try {
				leftPole = String.valueOf(left.get(i));
			} catch (Exception e) {
			}

			try {
				middlePole = String.valueOf(middle.get(i));
			} catch (Exception e) {
			}

			try {
				rightPole = String.valueOf(right.get(i));
			} catch (Exception e) {
			}

			output += String.format("   %s   |   %s   |   %s%n", leftPole, middlePole, rightPole);
		}

		solution.add(output);

	}

	public static void main(String[] args) {

		// Брой дискове (може да се промени, напр. 3 или 4)
		int size = 3;
		n = size;

		// Решаване на пъзела и извеждане на всички стъпки в конзолата
		tower(n);

		for (int i = 0; i < solution.size(); i++) {
			System.out.println("Step " + i + ":\n" + solution.get(i));
		}
	}
}