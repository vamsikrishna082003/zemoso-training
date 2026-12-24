package com.solidexample;

import com.solidexample.dip.corrected.EmailSender;
import com.solidexample.dip.corrected.NotificationService;
import com.solidexample.isp.corrected.RegularUser;
import com.solidexample.isp.corrected.Visitor;
import com.solidexample.lsp.corrected.*;
import com.solidexample.ocp.corrected.FineService;
import com.solidexample.ocp.corrected.StaffFine;
import com.solidexample.ocp.corrected.StudentFine;
import com.solidexample.srp.corrected.BookManager;
import com.solidexample.srp.corrected.Librarian;

public class Main {
    public static void main(String[] args) {
        // srp
        BookManager bookManager = new BookManager();
        Librarian librarian = new Librarian();

        bookManager.addBook("Java Basics");
        librarian.recordActivity("Added book: Java Basics");

        //ocp
        FineService fineService = new FineService();
        System.out.println("Fine for student: " + fineService.getFine(new StudentFine(), 3));
        System.out.println("Fine for staff: " + fineService.getFine(new StaffFine(), 3));

        //lsp
        Student student = new Student("Vamsi");
        student.borrowBook();

        Teacher teacher = new Teacher("Krishna");
        teacher.borrowBook();

        Guest guest = new Guest("Raju");
        guest.requestBook();

        // isp
        RegularUser regularUser = new RegularUser();
        regularUser.renewBook();
        regularUser.searchBook();

        Visitor visitor = new Visitor();
        visitor.searchBook();
        //dip
        NotificationService notifier = new NotificationService(new EmailSender());
        notifier.notifyUser("Book return due tomorrow!");
    }
}
