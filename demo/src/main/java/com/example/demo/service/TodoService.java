package com.example.demo.service;

import com.example.demo.model.Todo;
import com.example.demo.repository.TodoRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class TodoService {

    private final TodoRepository todoRepository;

    public TodoService(TodoRepository todoRepository) {
        this.todoRepository = todoRepository;
    }

    // GET all todos
    public List<Todo> getAllTodos() {
        return todoRepository.findAll();
    }

    // GET todo by ID
    public Todo getTodoById(Long id) {
        return todoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Todo not found with id: " + id));
    }

    // CREATE todo
    public Todo saveTodo(Todo todo) {

        // Set createdAt automatically
        todo.setCreatedAt(LocalDateTime.now());

        return todoRepository.save(todo);
    }

    // UPDATE todo
    public Todo updateTodo(Long id, Todo updatedTodo) {

        Todo existingTodo = getTodoById(id);

        existingTodo.setTitle(updatedTodo.getTitle());
        existingTodo.setDescription(updatedTodo.getDescription());
        existingTodo.setCompleted(updatedTodo.isCompleted());

        // DO NOT change createdAt
        // existingTodo.setCreatedAt(existingTodo.getCreatedAt());

        return todoRepository.save(existingTodo);
    }

    // DELETE todo
    public void deleteTodo(Long id) {
        todoRepository.deleteById(id);
    }
}