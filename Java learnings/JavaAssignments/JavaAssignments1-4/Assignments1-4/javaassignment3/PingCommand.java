package env.javaassignments.javaassignment3;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Scanner;

public class PingCommand {

    public static double getMedianPingTime(String host, int count) {
        List<Integer> pingTimes = new ArrayList<>();

        try {
            // Create and start a ping process
            ProcessBuilder processBuilder = new ProcessBuilder("ping", "-n", String.valueOf(count), host);
            Process process = processBuilder.start();

            // Read the output of the ping command
            BufferedReader reader = new BufferedReader(new InputStreamReader(process.getInputStream()));
            String line;

            while ((line = reader.readLine()) != null) {
                // Extract time=XXms from the ping response line
                if (line.contains("time=")) {
                    int timeIndex = line.indexOf("time=");
                    int msIndex = line.indexOf("ms", timeIndex);
                    if (timeIndex != -1 && msIndex != -1) {
                        String timeStr = line.substring(timeIndex + 5, msIndex).trim();
                        try {
                            pingTimes.add(Integer.parseInt(timeStr));
                        } catch (NumberFormatException ignored) {}
                    }
                }
            }
            reader.close();
            process.waitFor();

            // If no valid times were collected, return -1
            if (pingTimes.isEmpty()) return -1;

            // Sort ping times to calculate median
            Collections.sort(pingTimes);
            int size = pingTimes.size();

            // Return median (average of middle two if even count)
            return (size % 2 == 1)
                    ? pingTimes.get(size / 2)
                    : (pingTimes.get(size / 2 - 1) + pingTimes.get(size / 2)) / 2.0;

        } catch (Exception e) {
            return -1;
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        // Read host and ping count from user input
        System.out.println("Enter Host :");
        String host = sc.nextLine();
        System.out.println("Enter Count:");
        int count = sc.nextInt();

        // Call method to get median ping time
        double result = getMedianPingTime(host, count);
        System.out.println(result == -1 ? "Failed" : result + " ms");
        sc.close();
    }
}
