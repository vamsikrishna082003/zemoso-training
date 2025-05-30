package com.solidexample.ocp.violated;

public class FineServiceViolation {
    public int getFine(String userType, int days) {
        if (userType.equals("student")) {
            return days * 2;
        } else if (userType.equals("staff")) {
            return 0;
        }
        return -1;
    }
}
