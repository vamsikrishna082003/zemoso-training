package com.oops.polymarphism.methodoverloading;
class Method_Overloading{
    public static void sum(int a, int b){
        System.out.println(a+b);
    }
    public static void sum(String a, int b){
        System.out.println(a+b);
    }
    public static void sum(int a, int b,int c){
        System.out.println(a+b);
    }
}
public class OverloadingExample {
    public static void main(String[] args){
        Method_Overloading.sum(5,10);
        Method_Overloading.sum(10,10,10);
        Method_Overloading.sum("Vamsi",22);
    }
}
