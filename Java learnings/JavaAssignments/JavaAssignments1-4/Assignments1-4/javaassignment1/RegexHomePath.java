package env.javaassignments.javaassignment1;

import java.io.File;
import java.util.Scanner;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.regex.PatternSyntaxException;

public class RegexHomePath {

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        //String homeDir = "D:\\";
        String homeDir = "C:\\Users\\vamsi\\Documents";
        System.out.println("Searching in directory: " + homeDir);

        while (true) {
            System.out.print("\nEnter regex to search for files: ");
            String input = scanner.nextLine();

            if (input.equalsIgnoreCase("exit")) {
                System.out.println("Exiting");
                break;
            }

            Pattern pattern;
            try {
                pattern = Pattern.compile(input);
            } catch (PatternSyntaxException e) {
                System.out.println("Invalid regex. Try again.");
                continue;
            }

            System.out.println("Searching for files matching: " + input);
            searchFiles(new File(homeDir), pattern);
        }
    }

    public static void searchFiles(File dir, Pattern pattern) {
        File[] files = dir.listFiles();
        if (files == null) return;

        for (File file : files) {
            if (file.isDirectory()) {
                searchFiles(file, pattern);
            } else {
                Matcher matcher = pattern.matcher(file.getName());
                if (matcher.find()) {
                    System.out.println(file.getAbsolutePath());
                }
            }
        }
    }
}