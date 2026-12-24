package env.javaassignments.javaassignment10;

public class SListIterator<T> {
    private Link<T> current;

    public SListIterator(Link<T> head) {
        this.current = head;
    }

    public void insert(T data) {
        current.next = new Link<>(data);
        current = current.next;
    }

    public void remove() {
        if (current.next != null) {
            current.next = current.next.next;
        }
    }
}