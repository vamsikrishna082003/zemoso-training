package env.javaassignments.javaassignment5.vamsi.assignment.data;

public class Data {
    int number;
    char character;

    public void printMemberVariables() {
        // Default values: int -> 0, char -> empty char
        System.out.println("Default int: " + number);       // prints 0
        System.out.println("Default char: " + character);   // prints empty char
    }
    public void printLocalVariables() {
        // Local variables must be initialized before use
        /*
        int localInt;
        char localChar;
        System.out.println(localInt); // Compilation error
        System.out.println(localChar); // Compilation error
        */

        // Explanation:
        // In Java, local variables are not initialized by default.
        // Trying to use them without initializing will result in a compile-time error.
    }
}
