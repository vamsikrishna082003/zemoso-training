package env.javaassignments.javaassignment7.innerclasstest;

public class OuterClass2 extends OuterClass1 {
    public class InnerClass2 extends InnerClass1 {
        public InnerClass2(String msg) {
            // Call super constructor from OuterClass1.InnerClass1
            OuterClass2.this.super(msg + " from InnerClass2");
            System.out.println("InnerClass2 Constructor: " + msg);
        }
    }
}
