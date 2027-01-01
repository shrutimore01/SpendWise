
package com.shruti.SpendWise.controller;

import com.shruti.SpendWise.entity.Budget;
import com.shruti.SpendWise.service.BudgetService;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/budgets")
@CrossOrigin(origins = "http://localhost:5173")
public class BudgetController {

    private final BudgetService budgetService;

    public BudgetController(BudgetService budgetService) {
        this.budgetService = budgetService;
    }

    // Add budget
    @PostMapping
    public Budget addBudget(@RequestBody Budget budget) {
        return budgetService.addBudget(budget);
    }

    // Get all budgets
    @GetMapping
    public List<Budget> getAllBudgets() {
        return budgetService.getAllBudgets();
    }

    // Get budget by ID
    @GetMapping("/{id}")
    public Budget getBudgetById(@PathVariable Long id) {
        return budgetService.getBudgetById(id);
    }

    // Get budgets by month and year
    @GetMapping("/filter")
    public List<Budget> getBudgetsByMonthAndYear(
            @RequestParam Integer month,
            @RequestParam Integer year) {

        return budgetService.getBudgetsByMonthAndYear(month, year);
    }

    // Update budget
    @PutMapping("/{id}")
    public Budget updateBudget(
            @PathVariable Long id,
            @RequestBody Budget budget) {

        return budgetService.updateBudget(id, budget);
    }

    // Delete budget
    @DeleteMapping("/{id}")
    public String deleteBudget(@PathVariable Long id) {
        budgetService.deleteBudget(id);

        return "Budget deleted successfully.";
    }
}
