package env.javaassignments.javaassignment9;

import java.util.Scanner;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class SentenceChecking {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println("Enter a sentence:");
        String sentence = sc.nextLine();

        String regex = "^[A-Z].*\\.$";

        Pattern pattern = Pattern.compile(regex);

        Matcher matcher = pattern.matcher(sentence);

        if (matcher.matches()) {
            System.out.println(" Valid sentence format.");
        } else {
            System.out.println(" InValid sentence format.");
        }
    }
}

