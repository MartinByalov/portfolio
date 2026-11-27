import java.util.Formatter;

// Пример за форматиране на текст и числа с класа Formatter
public class FormatterExample {

	public static void main(String[] args) {

		Formatter f = new Formatter();

		// Форматиране на низ, цяло число и число с плаваща запетая
		f.format("Formatting %s is easy %d %f", "with Java", 10, 98.6);
		System.out.println(f);

	}
}