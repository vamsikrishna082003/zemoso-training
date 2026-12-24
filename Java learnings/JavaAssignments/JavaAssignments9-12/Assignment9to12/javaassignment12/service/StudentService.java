package env.javaassignments.javaassignment12.service;

import env.javaassignments.javaassignment12.model.Student;

import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

public class StudentService {
    private final List<Student> students;

    public StudentService(List<Student> students) {
        this.students = students;
    }

    public void printAllDepartments() {
        students.stream()
                .map(Student::getDepartment)
                .distinct()
                .forEach(System.out::println);
    }

    public void printStudentsEnrolledAfter(int year) {
        students.stream()
                .filter(s -> s.getYearOfEnrollment() > year)
                .map(Student::getName)
                .forEach(System.out::println);
    }

    public void printMaleStudentsInCS() {
        students.stream()
                .filter(s -> s.getGender().equalsIgnoreCase("Male"))
                .filter(s -> s.getDepartment().equalsIgnoreCase("Computer Science"))
                .forEach(System.out::println);
    }

    public void printGenderCount() {
        Map<String, Long> countByGender = students.stream()
                .collect(Collectors.groupingBy(Student::getGender, Collectors.counting()));
        countByGender.forEach((gender, count) -> System.out.println(gender + ": " + count));
    }

    public void printAverageAgeByGender() {
        Map<String, Double> avgAge = students.stream()
                .collect(Collectors.groupingBy(Student::getGender, Collectors.averagingInt(Student::getAge)));
        avgAge.forEach((gender, age) -> System.out.println(gender + ": " + age));
    }

    public void printTopperStudent() {
        students.stream()
                .max(Comparator.comparingDouble(Student::getPercentTillDate))
                .ifPresent(System.out::println);
    }

    public void printStudentCountPerDept() {
        students.stream()
                .collect(Collectors.groupingBy(Student::getDepartment, Collectors.counting()))
                .forEach((dept, count) -> System.out.println(dept + ": " + count));
    }

    public void printAvgPercentPerDept() {
        students.stream()
                .collect(Collectors.groupingBy(Student::getDepartment, Collectors.averagingDouble(Student::getPercentTillDate)))
                .forEach((dept, avg) -> System.out.println(dept + ": " + avg));
    }

    public void printYoungestMaleInElectronic() {
        students.stream()
                .filter(s -> s.getGender().equalsIgnoreCase("Male") && s.getDepartment().equalsIgnoreCase("Electronic"))
                .min(Comparator.comparingInt(Student::getAge))
                .ifPresent(System.out::println);
    }

    public void printCSGenderCount() {
        students.stream()
                .filter(s -> s.getDepartment().equalsIgnoreCase("Computer Science"))
                .collect(Collectors.groupingBy(Student::getGender, Collectors.counting()))
                .forEach((gender, count) -> System.out.println(gender + ": " + count));
    }
}