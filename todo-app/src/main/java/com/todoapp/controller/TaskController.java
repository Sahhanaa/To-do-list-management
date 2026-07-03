package com.todoapp.controller;

import com.todoapp.dto.TaskRequest;
import com.todoapp.dto.TaskResponse;
import com.todoapp.service.TaskService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tasks")
@RequiredArgsConstructor
public class TaskController {

    private final TaskService taskService;

    @GetMapping
    public ResponseEntity<List<TaskResponse>> getMyTasks(Authentication auth) {
        return ResponseEntity.ok(taskService.getMyTasks(auth.getName()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<TaskResponse> getTask(Authentication auth, @PathVariable Long id) {
        return ResponseEntity.ok(taskService.getTaskById(auth.getName(), id));
    }

    @PostMapping
    public ResponseEntity<TaskResponse> createTask(Authentication auth, @Valid @RequestBody TaskRequest request) {
        return ResponseEntity.ok(taskService.createTask(auth.getName(), request));
    }

    @PutMapping("/{id}")
    public ResponseEntity<TaskResponse> updateTask(Authentication auth, @PathVariable Long id,
                                                     @Valid @RequestBody TaskRequest request) {
        return ResponseEntity.ok(taskService.updateTask(auth.getName(), id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteTask(Authentication auth, @PathVariable Long id) {
        taskService.deleteTask(auth.getName(), id);
        return ResponseEntity.ok().body("{\"message\":\"Task deleted\"}");
    }
}
