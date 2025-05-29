package com.solidprinciples.ocp.violated;
class NotificationService {
    void send(String type) {
        if (type.equals("email")) {
            System.out.println("Sending Email...");
        }
        else if (type.equals("sms")) {
            System.out.println("Sending SMS...");
        }
        // Adding more types will require modifying this method again => violates OCP
    }
}
public class OcpViolates {
       public static void main(String[] args){
           NotificationService service = new NotificationService();
           service.send("email");
           service.send("sms");
       }
}
