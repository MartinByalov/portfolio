// Конзолно извеждане на решенията за задачата за осемте царици
public class Solution {

	public static void main(String[] args) {

		// Изчисляване на всички валидни разположения
		final EightQueens solution = new EightQueens();
		solution.solve(0);

		System.out.println("Total number of solutions: " + solution.count);

		// Отпечатване на първите 3 решения (всички са solution.count)
		int previewCount = Math.min(3, solution.count);
		for (int i = 0; i < previewCount; i++) {
			System.out.print(solution.toString(i));
		}
	}
}
