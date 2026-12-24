package env.javaassignments.javaassignment6.stringconstructor;

public class StringConstructor {
    StringConstructor(String message) {
        System.out.println("Constructor called: " + message);
    }

    public static void main(String[] args) {
        StringConstructor[] arr = new StringConstructor[5];
        // No constructor is called here
    }
}
