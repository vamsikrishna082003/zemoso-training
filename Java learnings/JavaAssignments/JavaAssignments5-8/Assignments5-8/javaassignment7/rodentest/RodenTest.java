package env.javaassignments.javaassignment7.rodentest;

public class RodenTest {
    public static void main(String[] args) {
        Rodent[] rodents = { new Mouse(), new Gerbil(), new Hamster() };
        for (Rodent r : rodents) {
            r.eat();
            r.run();
        }
    }
}
