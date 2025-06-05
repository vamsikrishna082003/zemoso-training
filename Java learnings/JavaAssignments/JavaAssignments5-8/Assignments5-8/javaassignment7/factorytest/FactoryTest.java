package env.javaassignments.javaassignment7.factorytest;

public class FactoryTest {
    public static void testCycle(CycleFactory factory) {
        Cycle cycle = factory.createCycle();
        cycle.ride();
    }

    public static void main(String[] args) {
        testCycle(new UnicycleFactory());
        testCycle(new BicycleFactory());
        testCycle(new TricycleFactory());
    }
}