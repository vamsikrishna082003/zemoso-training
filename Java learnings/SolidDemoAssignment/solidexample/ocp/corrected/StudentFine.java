package com.solidexample.ocp.corrected;

public class StudentFine implements FineCalculator {
    public int calculateFine(int daysLate) {
        return daysLate * 10;
    }
}
