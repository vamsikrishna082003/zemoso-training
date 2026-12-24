package env.javaassignments.javaassignment5.vamsi.assignment.singleton;

public class Singleton {
    private String message;

    private Singleton(String message) {
        this.message = message;
    }

    public static Singleton createInstance(String msg) {
        return new Singleton(msg);
    }

    public void printMessage() {
        System.out.println("Message: " + message);
    }

}
