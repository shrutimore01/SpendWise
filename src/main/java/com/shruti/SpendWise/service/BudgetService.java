
package com.shruti.SpendWise.service;

import com.shruti.SpendWise.entity.Budget;
import com.shruti.SpendWise.entity.User;
import com.shruti.SpendWise.repository.BudgetRepository;
import com.shruti.SpendWise.repository.UserRepository;

import org.springframework.stereotype.Service;
import org.springframework.security.core.context.SecurityContextHolder;

import java.util.List;

@Service
public class BudgetService {

    private final BudgetRepository budgetRepository;
    private final UserRepository userRepository;

    public BudgetService(
            BudgetRepository budgetRepository,
            UserRepository userRepository) {
        this.budgetRepository = budgetRepository;
        this.userRepository = userRepository;
    }

    // Get currently logged-in user
    private User getCurrentUser() {
        String email = SecurityContextHolder.getContext()
                .getAuthentication().getName();

        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    // Add budget for logged-in user
    public Budget addBudget(Budget budget) {
        budget.setUser(getCurrentUser());
        return budgetRepository.save(budget);
    }

    // Get only logged-in user's budgets
    public List<Budget> getAllBudgets() {
        User user = getCurrentUser();
        return budgetRepository.findByUserId(user.getId());
    }

    // Get budget by ID belonging to logged-in user
    public Budget getBudgetById(Long id) {
        User user = getCurrentUser();

        return budgetRepository.findByIdAndUserId(id, user.getId())
                .orElseThrow(() -> new RuntimeException("Budget not found"));
    }

    // Get logged-in user's budgets by month and year
    public List<Budget> getBudgetsByMonthAndYear(
            Integer month, Integer year) {

        User user = getCurrentUser();

        return budgetRepository.findByUserIdAndMonthAndYear(
                user.getId(), month, year);
    }

    // Update only logged-in user's budget
    public Budget updateBudget(Long id, Budget updatedBudget) {

        Budget existingBudget = getBudgetById(id);

        existingBudget.setCategory(updatedBudget.getCategory());
        existingBudget.setBudgetLimit(updatedBudget.getBudgetLimit());
        existingBudget.setMonth(updatedBudget.getMonth());
        existingBudget.setYear(updatedBudget.getYear());

        return budgetRepository.save(existingBudget);
    }

    // Delete only logged-in user's budget
    public void deleteBudget(Long id) {
        Budget existingBudget = getBudgetById(id);
        budgetRepository.delete(existingBudget);
    }
}
