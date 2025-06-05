package env.javaassignments.javaassignment2;

import java.util.HashSet;
import java.util.Scanner;

public class AlphabetCheck{
    public static void main(String[] args){
        Scanner sc=new Scanner(System.in);
        System.out.println("enter a string to check whether contains 26 letters");
        String input=sc.nextLine();
        boolean result=containsAllAlphabets(input);
        if(result){
            System.out.println("given string contains all Alphabets");
        }
        else{
            System.out.println("given String doesn't contain all the Alphabets");
        }
    }
    public static boolean containsAllAlphabets(String input){
        if(input==null){
            return false;
        }
        HashSet<Character> letters=new HashSet<>();
        for(char ch : input.toLowerCase().toCharArray()){
            if(ch >= 'a' && ch <='z' ){
                letters.add(ch);
            }
        }
        return letters.size()==26;
    }
}