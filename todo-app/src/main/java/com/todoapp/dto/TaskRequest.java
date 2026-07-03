package com.todoapp.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

import java.time.LocalDate;

@Data
public class TaskRequest {
    @NotBlank(message = "Task title is required")
    private String title;

    private String description;

    private LocalDate dueDate;

    private String priority; // Low, Medium, High

    private String status;   // Pending, Completed
}
