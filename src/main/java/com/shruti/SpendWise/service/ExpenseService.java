
package com.shruti.SpendWise.service;

import com.shruti.SpendWise.entity.Expense;
import com.shruti.SpendWise.entity.User;
import com.shruti.SpendWise.repository.ExpenseRepository;
import com.shruti.SpendWise.repository.UserRepository;

import org.springframework.stereotype.Service;
import org.springframework.security.core.context.SecurityContextHolder;

import java.util.List;

@Service
public class ExpenseService {

    private final ExpenseRepository expenseRepository;
    private final UserRepository userRepository;

    public ExpenseService(
            ExpenseRepository expenseRepository,
            UserRepository userRepository) {
        this.expenseRepository = expenseRepository;
        this.userRepository = userRepository;
    }

    // Get currently logged-in user
    private User getCurrentUser() {
        String email = SecurityContextHolder.getContext()
                .getAuthentication().getName();

        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    // Add expense for logged-in user
    public Expense addExpense(Expense expense) {
        expense.setUser(getCurrentUser());
        return expenseRepository.save(expense);
    }

    // Get only logged-in user's expenses
    public List<Expense> getAllExpenses() {
        User user = getCurrentUser();
        return expenseRepository.findByUserId(user.getId());
    }

    // Delete only logged-in user's expense
    public void deleteExpense(Long id) {
        User user = getCurrentUser();

        Expense expense = expenseRepository.findByIdAndUserId(id, user.getId())
                .orElseThrow(() -> new RuntimeException("Expense not found"));

        expenseRepository.delete(expense);
    }

    // Update only logged-in user's expense
    public Expense updatedExpense(Long id, Expense updatedExpense) {
        User user = getCurrentUser();

        Expense existingExpense = expenseRepository.findByIdAndUserId(id, user.getId())
                .orElseThrow(() -> new RuntimeException("Expense not found"));

        existingExpense.setTitle(updatedExpense.getTitle());
        existingExpense.setAmount(updatedExpense.getAmount());
        existingExpense.setCategory(updatedExpense.getCategory());
        existingExpense.setDate(updatedExpense.getDate());

        return expenseRepository.save(existingExpense);
    }

    // Get one expense belonging to logged-in user
    public Expense getExpenseById(Long id) {
        User user = getCurrentUser();

        return expenseRepository.findByIdAndUserId(id, user.getId())
                .orElseThrow(() -> new RuntimeException("Expense not found"));
    }
}
