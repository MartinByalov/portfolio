import java.lang.StringBuilder;

// Демонстрация на основните операции с класа StringBuilder
public class StringBuilderSample {

	public static void main(String[] args) {

		StringBuilder sb = new StringBuilder();

		// Добавяне в края
		System.out.println("append(): ");
		sb.append("java");
		System.out.println(sb);

		// Вмъкване на определена позиция
		System.out.println("\ninsert(): ");
		sb.insert(0, "Java");
		System.out.println(sb);

		// Замяна на подниз по индекси
		System.out.println("\nreplace(): ");
		sb.replace(1, 3, "Java");
		System.out.println(sb);

		// Изтриване на подниз по индекси
		System.out.println("\ndelete(): ");
		sb.delete(1, 3);
		System.out.println(sb);

		// Обръщане на символите в низа
		System.out.println("\nreverse(): ");
		sb.reverse();
		System.out.println(sb);

		// Гарантиране на минимален капацитет на буфера
		System.out.println("\nensureCapacity(10): ");
		sb.ensureCapacity(10);
		System.out.println("capacity: " + sb.capacity());
	}

}
