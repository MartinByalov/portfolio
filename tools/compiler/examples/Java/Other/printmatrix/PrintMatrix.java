/*
 * one dimensional array - vector
 * two dimensional array - matrix
 */

// Демонстрация на обхождане и отпечатване на двумерен масив (матрица)
public class PrintMatrix {

	public static void main(String[] args) {

		// Двумерен масив с 2 реда и 4 колони
		int[][] matrix = { 
				{ 1, 2, 3, 4 }, 
				{ 5, 6, 7, 8 } };
			  
		System.out.println("original matrix...");

		// Обхождане по редове и колони
		for (int row = 0; row < matrix.length; row++) {
			for (int col = 0; col < matrix[0].length; col++) {

				System.out.printf("%d ", matrix[row][col]);

			}

			System.out.println();
		
		}
	}
}
