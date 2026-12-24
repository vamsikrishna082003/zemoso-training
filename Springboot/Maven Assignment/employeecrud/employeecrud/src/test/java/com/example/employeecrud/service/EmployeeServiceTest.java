package com.example.employeecrud.service;

import com.example.employeecrud.model.Employee;
import com.example.employeecrud.repository.EmployeeRepository;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;

import java.util.*;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

public class EmployeeServiceTest {


    private EmployeeRepository repo;


    private EmployeeService service;

    @BeforeEach  //  Runs before each test method
    public void setup() {
        repo = mock(EmployeeRepository.class);  //  Create mock repo
        service = new EmployeeService(repo);    //  Inject mock repo
    }

    @Test
    @DisplayName("Should return list of employees")
    void testGetAll() {
        List<Employee> list = Arrays.asList(
                new Employee("Alice", "HR"),
                new Employee("Bob", "Dev")
        );

        when(repo.findAll()).thenReturn(list);  //  Simulate repository call

        assertEquals(2, service.getAll().size());  //  Assert result
    }

    @Test
    @DisplayName("Should return employee by ID")
    void testGetById() {
        Employee e = new Employee("Alice", "HR");

        when(repo.findById(1L)).thenReturn(Optional.of(e));  //  Stub findById

        assertEquals("HR", service.getById(1L).getRole());  //  Verify result
    }

    @Test
    @DisplayName("Should save and return employee")
    void testSave() {
        Employee e = new Employee("John", "Tester");

        when(repo.save(e)).thenReturn(e);  //  Simulate save

        assertEquals("John", service.save(e).getName());
    }

    @Test
    @DisplayName("Should call delete by ID once")
    void testDelete() {
        service.delete(1L);
        verify(repo, times(1)).deleteById(1L);  //  Verify delete was called
    }
}
