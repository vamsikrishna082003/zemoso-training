package env.javaassignments.javaassignment7.interfacetest;

public class InterfaceTest {
    static void takeA(A obj) { obj.a1(); obj.a2(); }
    static void takeB(B obj) { obj.b1(); obj.b2(); }
    static void takeC(C obj) { obj.c1(); obj.c2(); }
    static void takeD(D obj) { obj.d1(); }

    public static void main(String[] args) {
        MyClass obj = new MyClass();
        takeA(obj); takeB(obj); takeC(obj); takeD(obj);
    }
}
