package env.javaassignments.javaassignment7.innerclasstest;

public class InnerClassTest {
    public static void main(String[] args) {
        OuterClass2 outer = new OuterClass2();
        OuterClass2.InnerClass2 inner = outer.new InnerClass2("Hello");
    }
}