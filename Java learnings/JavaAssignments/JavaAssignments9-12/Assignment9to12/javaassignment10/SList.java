package env.javaassignments.javaassignment10;

public class SList<T> {
    private final Link<T> head = new Link<>(null); // Dummy head

    public SListIterator<T> iterator() {
        return new SListIterator<>(head);
    }

    @Override
    public String toString() {
        StringBuilder result = new StringBuilder();
        Link<T> current = head.next;
        while (current != null) {
            result.append(current.data).append(" -> ");
            current = current.next;
        }
        return result.append("null").toString();
    }
}
