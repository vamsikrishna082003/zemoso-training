package com.solidexample.dip.violated;

import com.solidexample.dip.corrected.EmailSender;

public class NotificationServiceViolation {
    private EmailSender sender = new EmailSender(); // tightly coupled

    public void notifyUser(String msg) {
        sender.send(msg);
    }
}
