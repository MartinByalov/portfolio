import java.util.Date;
import java.text.SimpleDateFormat;

// Пример за форматиране на текущата дата и час чрез SimpleDateFormat
public class SimpleDateFormatExample {

	public static void main(String[] args) {

		Date dNow = new Date();

		// Задаване на шаблон за ден от седмицата, дата и час
		SimpleDateFormat format = new SimpleDateFormat("E yyyy.MM.dd 'at' hh:mm:ss a zzz");

		System.out.println("Current date is: " + format.format(dNow));
	}
}
