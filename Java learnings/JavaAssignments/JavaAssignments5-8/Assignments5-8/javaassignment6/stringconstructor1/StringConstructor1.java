package env.javaassignments.javaassignment6.stringconstructor1;

public class StringConstructor1 {
    StringConstructor1(String message) {
        System.out.println("Constructor called: " + message);
    }

    public static void main(String[] args) {
        StringConstructor1[] arr = new StringConstructor1[5];

        for (int i = 0; i < arr.length; i++) {
            arr[i] = new StringConstructor1("Object " + (i + 1)); // Step 3
        }
    }
}
