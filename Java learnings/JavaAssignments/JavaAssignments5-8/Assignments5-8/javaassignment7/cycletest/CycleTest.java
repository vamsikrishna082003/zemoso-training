package env.javaassignments.javaassignment7.cycletest;

public class CycleTest {
    public static void main(String[] args) {
        Cycle[] cycles = { new Unicycle(), new Bicycle(), new Tricycle() };
        // Not possible directly: cycles[0].balance();
        ((Unicycle) cycles[0]).balance();
        ((Bicycle) cycles[1]).balance();

        // ((Tricycle) cycles[2]).balance(); // Compile error if tried
    }
}
