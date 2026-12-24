package com.oops.abstraction;

abstract class Code{
    String Name;
    abstract void age(int num);
    void content(){
        System.out.println("Content from abstract class code");
    }
}
class Insta extends Code{
     void age(int num){
        System.out.println("my age is " +num);
    }
}
public class AbstarctExample {
    public static void main(String[] args){
        Insta i=new Insta();
        i.Name="vamsi";
        System.out.println(i.Name);
        i.content();
        i.age(21);
    }

}
