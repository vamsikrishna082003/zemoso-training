package com.example.courseservice.controller;

import com.example.courseservice.dto.CourseRequestDTO;
import com.example.courseservice.dto.CourseResponseDTO;
import com.example.courseservice.service.CourseService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/courses")
public class CourseController {

    @Autowired
    private CourseService courseService;

    @GetMapping
    public List<CourseResponseDTO> getAll () {
        return courseService.getAllCourses();
    }

    @PostMapping
    public CourseResponseDTO create(@RequestBody CourseRequestDTO requestDTO){
        return courseService.saveCourse(requestDTO);
    }

    @GetMapping("/{id}")
    public ResponseEntity<CourseResponseDTO> get(@PathVariable Long id){
        return courseService.getById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id){
        courseService.deleteById(id);
    }
}
