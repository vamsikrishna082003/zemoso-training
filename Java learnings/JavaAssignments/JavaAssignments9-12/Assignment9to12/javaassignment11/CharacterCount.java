package env.javaassignments.javaassignment11;

import java.io.*;
import java.util.HashMap;
import java.util.Map;

public class CharacterCount {
    public static void main(String[] args) {
        if (args.length < 1) {
            System.out.println("Please provide input filename as a command-line argument.");
            return;
        }
        String inputFileName = args[0];
        Map<Character, Integer> charCountMap = new HashMap<>();

        try (BufferedReader reader = new BufferedReader(new FileReader(inputFileName))) {
            int ch;
            while ((ch = reader.read()) != -1) {
                char character = (char) ch;
                charCountMap.put(character, charCountMap.getOrDefault(character, 0) + 1);
            }
        } catch (IOException e) {
            System.out.println("Error reading file: " + e.getMessage());
            return;
        }

        // Write output
        try (BufferedWriter writer = new BufferedWriter(new FileWriter("CharacterCountOutput.txt"))) {
            for (Map.Entry<Character, Integer> entry : charCountMap.entrySet()) {
                writer.write("'" + entry.getKey() + "' : " + entry.getValue());
                writer.newLine();
            }
            System.out.println("Character count written to CharacterCountOutput.txt");
        } catch (IOException e) {
            System.out.println("Error writing file: " + e.getMessage());
        }
    }
}