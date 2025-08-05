package com.example.studentservice.dto;

import lombok.Data;

@Data
public class StudentResponseDTO {

    private Long id;
    private String name;
    private String age;
    private Long courseid;
}
