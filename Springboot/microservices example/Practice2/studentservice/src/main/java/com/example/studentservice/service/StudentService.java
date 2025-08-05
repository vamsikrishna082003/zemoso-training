package com.example.studentservice.service;

import com.example.studentservice.VO.Course;
import com.example.studentservice.VO.ResponseTemplateVO;
import com.example.studentservice.dto.StudentRequestDTO;
import com.example.studentservice.dto.StudentResponseDTO;
import com.example.studentservice.model.Student;
import com.example.studentservice.repository.StudentRepository;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class StudentService {

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private ModelMapper modelMapper;

    @Autowired
    private RestTemplate restTemplate;


    public StudentResponseDTO saveStudent(StudentRequestDTO requestDTO) {
        Student student=modelMapper.map(requestDTO,Student.class);
        Student saved=studentRepository.save(student);
        return modelMapper.map(saved, StudentResponseDTO.class);
    }

    public List<StudentResponseDTO> getAllStudents() {
        return studentRepository.findAll()
                .stream()
                .map( stu -> modelMapper.map(stu,StudentResponseDTO.class))
                .collect(Collectors.toList());
    }

    public Optional<StudentResponseDTO> getById(Long id) {
        return studentRepository.findById(id)
                .map(stu -> modelMapper.map(stu, StudentResponseDTO.class));

    }

    public void deleteById(Long id) {
        studentRepository.deleteById(id);
    }

    public ResponseTemplateVO getStudentWithCourse(Long id) {
        ResponseTemplateVO vo = new ResponseTemplateVO();

        Student student = studentRepository.findById(id).orElse(null);
        if (student == null) return vo;

        Course course = restTemplate.getForObject("http://COURSE-SERVICE/courses/" + student.getCourseid(), Course.class);

        vo.setStudent(student);
        vo.setCourse(course);
        return vo;
    }

}
