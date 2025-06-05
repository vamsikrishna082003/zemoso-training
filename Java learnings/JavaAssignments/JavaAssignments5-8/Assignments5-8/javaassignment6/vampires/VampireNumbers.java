package env.javaassignments.javaassignment6.vampires;

import java.util.Arrays;

public class VampireNumbers {
    public static void main(String[] args) {
        int count = 0;
        long num = 1000;

        while (count < 100) {
            if (isVampire(num)) {
                System.out.println(num);
                count++;
            }
            num++;
        }
    }

    // Function to check if a number is a vampire number
    static boolean isVampire(long num) {
        String numStr = String.valueOf(num);
        int len = numStr.length();

        if (len % 2 != 0) return false;

        int halfLen = len / 2;
        long lower = (long) Math.pow(10, halfLen - 1);
        long upper = (long) Math.pow(10, halfLen);

        for (long x = lower; x < upper; x++) {
            if (num % x != 0) continue;

            long y = num / x;

            // x and y must have half the number of digits
            if (String.valueOf(y).length() != halfLen) continue;

            // Both should not end with 0
            if (x % 10 == 0 && y % 10 == 0) continue;

            // Check if digits of x+y form num
            char[] original = numStr.toCharArray();
            char[] combined = (String.valueOf(x) + y).toCharArray();
            Arrays.sort(original);
            Arrays.sort(combined);

            if (Arrays.equals(original, combined)) return true;
        }

        return false;
    }
}
