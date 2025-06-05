
package env.javaassignments.javaassignment4;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.Scanner;

public class KYCDateRange {

    static DateTimeFormatter formatter = DateTimeFormatter.ofPattern("dd-MM-yyyy");

    public static void checkKYCWindow(String signUpStr, String currentStr) {
        LocalDate signupDate = LocalDate.parse(signUpStr, formatter);
        LocalDate currentDate = LocalDate.parse(currentStr, formatter);

        // If signup date is after current date, invalid scenario
        if (signupDate.isAfter(currentDate)) {
            System.out.println("No range");
            return;
        }
        // Get anniversary of signup date in the current year
        LocalDate anniversary = signupDate.withYear(currentDate.getYear());

        // If anniversary hasn't occurred yet this year, use last year's
        if (anniversary.isAfter(currentDate)) {
            anniversary = anniversary.minusYears(1);
        }
        // Calculate KYC window: ±30 days around anniversary
        LocalDate startRange = anniversary.minusDays(30);
        LocalDate endRange = anniversary.plusDays(30);

        // KYC cannot be filled in future
        if (endRange.isAfter(currentDate)) {
            endRange = currentDate;
        }
        System.out.println(formatter.format(startRange) + " " + formatter.format(endRange));
    }
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        try {
            int n = Integer.parseInt(scanner.nextLine().trim()); // Read number of test cases

            for (int i = 0; i < n; i++) {
                String line = scanner.nextLine().trim();
                String[] dates = line.split(" ");
                if (dates.length != 2) {
                    System.out.println("Invalid input format");
                    continue;
                }
                checkKYCWindow(dates[0], dates[1]);
            }
        } catch (Exception e) {
            System.out.println("Invalid input or error: " + e.getMessage());
        }
    }
}
