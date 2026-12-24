package env.javaassignments.javaassignment10;

public class SListTest {
    public static void main(String[] args) {
        SList<String> list = new SList<>();
        SListIterator<String> iterator = list.iterator();

        iterator.insert("A");
        iterator.insert("B");
        iterator.insert("C");
        System.out.println("After insertions: " + list);

        iterator = list.iterator(); // Reset iterator
        iterator.remove();
        System.out.println("After removing first element: " + list);

        iterator.insert("D");
        System.out.println("After inserting D: " + list);
    }
}