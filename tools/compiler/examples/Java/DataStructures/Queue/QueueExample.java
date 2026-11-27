// Реализация на кръгова опашка (FIFO) с масив
public class QueueExample {

   private int[] queue;
   private int capacity, size;
   private int front, rear;


   // Инициализира опашка с фиксиран капацитет
   public QueueExample(int capacity){

       this.capacity = capacity;
       queue = new int[capacity];
       this.size = 0;
       this.front = 0;
       this.rear = -1;

   }

   // Проверява дали опашката е празна
   public boolean isEmpty(){

       return size == 0;
   }

   // Проверява дали опашката е пълна
   public boolean isFull(){

       return size == capacity;
       }

       // Добавяне на елемент

    public void enqueue(int value){

       if(isFull()){
           System.out.println("Опашката е пълна.");
       }

       rear = (rear + 1) % capacity;
       queue[rear] = value;

       size++;

   }

   // Премахване на елемент

    public int dequeue(){

       if(isEmpty()){
           throw new RuntimeException("Опашката е празна");
       }

       int value = queue[front];

       front = (front + 1) % capacity;

       size--;
       return value;
    }

    // Връща текущия брой елементи в опашката
    public int getSize(){
       return size;
    }

    // Връща първия елемент в опашката без да го премахва
    public int peek(){

       if(isEmpty()) throw new RuntimeException("Опашката е празна");

       return queue[front];
    }

    // Отпечатване
    public void printQueue(){

       if(isEmpty()){
           throw new RuntimeException("Опашката е празна");
       }

       System.out.println("Опашка: ");

       int current = front;

       for(int i = 0; i < size; i++){
           System.out.print(queue[current] + " ");

           current = (current + 1) % capacity;
       }
       System.out.println();
    }

    // Демонстрация на добавяне, премахване и отпечатване на елементите в опашката
    public static void main(String[] args){

        QueueExample queue = new QueueExample(5);

        queue.enqueue(4);
        queue.enqueue(3);
        queue.enqueue(7);
        queue.printQueue();
        queue.dequeue();
        queue.printQueue();
        queue.dequeue();
        queue.printQueue();

    }
}