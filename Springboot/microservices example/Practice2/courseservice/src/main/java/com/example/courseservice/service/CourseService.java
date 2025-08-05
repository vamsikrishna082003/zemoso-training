package com.example.courseservice.service;

import com.example.courseservice.dto.CourseRequestDTO;
import com.example.courseservice.dto.CourseResponseDTO;
import com.example.courseservice.model.Course;
import com.example.courseservice.repository.CourseRepository;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class CourseService {

    @Autowired
    private CourseRepository courseRepository;

    @Autowired
    private ModelMapper modelMapper;

    public CourseResponseDTO saveCourse(CourseRequestDTO requestDTO){
        Course course=modelMapper.map(requestDTO,Course.class);
        Course saved=courseRepository.save(course);
        return modelMapper.map(saved, CourseResponseDTO.class);
    }

    public List<CourseResponseDTO> getAllCourses() {
        return courseRepository.findAll()
                .stream()
                .map(cou -> modelMapper.map(cou,CourseResponseDTO.class))
        .collect(Collectors.toList());
    }

    public Optional<CourseResponseDTO> getById(Long id) {
        return courseRepository.findById(id)
                .map(cou -> modelMapper.map(cou,CourseResponseDTO.class));
    }

    public void deleteById(Long id) {
        courseRepository.deleteById((id));
    }
}
