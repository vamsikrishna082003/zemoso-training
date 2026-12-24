package com.example.studentservice.dto;

import lombok.Data;

@Data
public class StudentRequestDTO {
    private Long id;
    private String name;
    private String age;
    private String address;
    private Long courseid;
}
