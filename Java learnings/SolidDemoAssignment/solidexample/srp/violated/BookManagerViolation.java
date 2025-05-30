package com.solidexample.srp.violated;

public class BookManagerViolation {
    public void addBook(String title) {
        System.out.println("Book added: " + title);
        recordActivity("Added book: " + title);  // SRP violation
    }
    public void removeBook(String title) {
        System.out.println("Book removed: " + title);
        recordActivity("Removed book: " + title);
    }
    private void recordActivity(String message) {
        System.out.println("LIBRARIAN RECORD: " + message);
    }
}
