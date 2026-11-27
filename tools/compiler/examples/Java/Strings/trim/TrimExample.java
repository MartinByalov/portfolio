// Пример за премахване на водещите и крайните празни интервали с trim()
public class TrimExample {

	public static void main(String[] args) {

		String string = new String("     Welcome to Github!          ");

		// Извеждане на низа без началните и крайните интервали
		System.out.println("Return value: " + string.trim());
	}

}
