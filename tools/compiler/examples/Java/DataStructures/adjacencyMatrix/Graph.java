// Представяне на неориентиран граф чрез матрица на съседство
class Graph{

    private int[][] adjacencyMatrix;
    private int numVertices; // върхове

    // Инициализира квадратна матрица на съседство с размер numVertices x numVertices
    public Graph(int numVertices){

        this.numVertices = numVertices;
        adjacencyMatrix = new int[numVertices][numVertices];

    }

    // Добавя неориентирано ребро между върховете i и j
    public void addEdge(int i, int j){

        adjacencyMatrix[i][j] = 1;
        adjacencyMatrix[j][i] = 1;

    }

    // Отпечатва матрицата на съседство
    public void printGraph(){

        for(int i = 0; i < numVertices; i++){
            for(int j = 0; j < numVertices; j++){

                System.out.print(adjacencyMatrix[i][j] + " ");

            }
            System.out.println();
        }

    }
}