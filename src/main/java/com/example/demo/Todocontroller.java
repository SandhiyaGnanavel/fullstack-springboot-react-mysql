package com.example.demo;


    

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PutMapping;





@RestController
@RequestMapping("/todos")
@CrossOrigin(origins = "http://localhost:5173")

public class Todocontroller {

    @Autowired
    private Todorepository repo;

    @PostMapping
    public Todomodel createTodo(@RequestBody Todomodel todo) {
        try {
            return repo.save(todo);
        } catch (Exception e) {
            e.printStackTrace();
            return null;
        }
    }
    

    @GetMapping
    public List<Todomodel> getAllTodos(){
        try {
            return repo.findAll();
        } catch (Exception e) {
            e.printStackTrace();
            return null;
        }
    }
    
    @GetMapping("/{id}")
    public Todomodel getTodoById(@PathVariable Long id) {
        try{
            return repo.findById(id).orElse( null);
        } catch (Exception e) {
            e.printStackTrace();
            return null;
        }
    }    

    @PutMapping("/{id}")
    public Todomodel updateTodo(@PathVariable Long id, @RequestBody Todomodel newTodo){
        try{
            return repo.findById(id).map(todo -> {
                todo.setTitle(newTodo.getTitle());
                todo.setDescription(newTodo.getDescription());
                todo.setDone(newTodo.isDone());
                return repo.save(todo);
            }).orElse( null);
        } catch (Exception e) {
            e.printStackTrace();
            return null;
        }
    }
    
    @DeleteMapping("/{id}")
    public String deleteTodo(@PathVariable Long id) {
        try{
            repo.deleteById(id);
            return "Deleted Successfully";
        } catch (Exception e) {
            e.printStackTrace();
            return "Failed to delete";
        }
    }
    
}