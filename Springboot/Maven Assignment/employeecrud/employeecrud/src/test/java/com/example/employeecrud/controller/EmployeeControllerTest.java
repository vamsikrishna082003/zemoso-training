package com.example.employeecrud.controller;

import com.example.employeecrud.model.Employee;
import com.example.employeecrud.service.EmployeeService;
import com.fasterxml.jackson.databind.ObjectMapper;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.BeforeEach;

import org.mockito.Mockito;

import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.util.Arrays;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(EmployeeController.class)  //  Loads only the web layer (Controller) for testing
public class EmployeeControllerTest {

    @Autowired
    private MockMvc mockMvc; //  Simulates HTTP requests without starting the server

    @MockBean
    private EmployeeService service;  //  Mocks the EmployeeService and injects it into the Controller

    private ObjectMapper mapper;

    @BeforeEach  //  Runs before each test case
    public void setup() {
        mapper = new ObjectMapper();  // Used to convert Java objects to JSON and vice versa
    }

    @Test
    @DisplayName("GET /employees should return all employees")  //  Better test description
    void testGetAll() throws Exception {
        when(service.getAll()).thenReturn(Arrays.asList(
                new Employee("A", "HR"),
                new Employee("B", "Dev")
        ));

        mockMvc.perform(get("/employees"))
                .andExpect(status().isOk())  //  Expect HTTP 200
                .andExpect(jsonPath("$.length()").value(2)); //  Check JSON list has 2 elements
    }

    @Test
    @DisplayName("POST /employees should save and return employee")  //  Better test name
    void testSave() throws Exception {
        Employee e = new Employee("Test", "QA");

        when(service.save(Mockito.any(Employee.class))).thenReturn(e); //  Simulate saving logic

        mockMvc.perform(post("/employees")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(mapper.writeValueAsString(e))) // Convert employee to JSON
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("Test"));  // Assert JSON response
    }
}
