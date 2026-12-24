package env.javaassignments.javaassignment8;

public class ErrorHandling {
    public static void main(String[] args) {
        ExceptionThrower et = new ExceptionThrower();
        try {
            et.throwExceptions();
        } catch (CustomException1 | CustomException2 | CustomException3 e) {
            System.out.println("Caught a custom exception: " + e.getMessage());
        } catch (NullPointerException e) {
            System.out.println("Caught a NullPointerException: " + e.getMessage());
        } finally {
            System.out.println("Finally block always executes.");
        }
    }
}
