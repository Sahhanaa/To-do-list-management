package com.todoapp.service;

import com.todoapp.dto.UserSummaryResponse;
import com.todoapp.entity.User;
import com.todoapp.repository.TaskRepository;
import com.todoapp.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final TaskRepository taskRepository;

    public List<UserSummaryResponse> getAllUsersWithTaskCounts() {
        List<User> users = userRepository.findAll();
        return users.stream()
                .map(u -> UserSummaryResponse.builder()
                        .id(u.getId())
                        .name(u.getName())
                        .email(u.getEmail())
                        .totalTasks(taskRepository.countByUser(u))
                        .build())
                .toList();
    }

    public User getByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
    }
}
