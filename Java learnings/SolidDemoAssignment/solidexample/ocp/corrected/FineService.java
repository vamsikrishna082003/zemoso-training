package com.solidexample.ocp.corrected;

public class FineService {
    public int getFine(FineCalculator calc, int days) {
        return calc.calculateFine(days);
    }
}
