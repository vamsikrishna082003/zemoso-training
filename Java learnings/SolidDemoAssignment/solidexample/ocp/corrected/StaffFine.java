package com.solidexample.ocp.corrected;

public class StaffFine implements FineCalculator {
    public int calculateFine(int daysLate) {
        return daysLate * 2;
    }
}
