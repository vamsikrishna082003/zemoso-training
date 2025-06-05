package env.javaassignments.javaassignment8;

import java.util.Random;

public class ExceptionThrower {
    public void throwExceptions() throws CustomException1, CustomException2, CustomException3 {
        int pick = new Random().nextInt(4);
        switch (pick) {
            case 0: throw new CustomException1("Custom Exception 1 occurred");
            case 1: throw new CustomException2("Custom Exception 2 occurred");
            case 2: throw new CustomException3("Custom Exception 3 occurred");
            case 3: throw new NullPointerException("Null Pointer Exception thrown");
        }
    }
}
