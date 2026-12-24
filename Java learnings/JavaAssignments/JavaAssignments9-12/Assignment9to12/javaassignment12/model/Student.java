package env.javaassignments.javaassignment12.model;

public class Student {
    private int id;
    private String name;
    private int age;
    private String gender;
    private String department;
    private int yearOfEnrollment;
    private double percentTillDate;

    public Student(int id, String name, int age, String gender, String department, int yearOfEnrollment, double percentTillDate) {
        this.id = id;
        this.name = name;
        this.age = age;
        this.gender = gender;
        this.department = department;
        this.yearOfEnrollment = yearOfEnrollment;
        this.percentTillDate = percentTillDate;
    }

    public int getId() { return id; }
    public String getName() { return name; }
    public int getAge() { return age; }
    public String getGender() { return gender; }
    public String getDepartment() { return department; }
    public int getYearOfEnrollment() { return yearOfEnrollment; }
    public double getPercentTillDate() { return percentTillDate; }

    @Override
    public String toString() {
        return name + " (" + id + ", " + gender + ", " + department + ", " + yearOfEnrollment + ", " + percentTillDate + "%)";
    }
}
