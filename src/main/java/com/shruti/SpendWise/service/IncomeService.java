
package com.shruti.SpendWise.service;

import com.shruti.SpendWise.entity.Income;
import com.shruti.SpendWise.entity.User;
import com.shruti.SpendWise.repository.IncomeRepository;
import com.shruti.SpendWise.repository.UserRepository;

import org.springframework.stereotype.Service;
import org.springframework.security.core.context.SecurityContextHolder;

import java.util.List;

@Service
public class IncomeService {

    private final IncomeRepository incomeRepository;
    private final UserRepository userRepository;

    public IncomeService(
            IncomeRepository incomeRepository,
            UserRepository userRepository) {
        this.incomeRepository = incomeRepository;
        this.userRepository = userRepository;
    }

    // Get currently logged-in user
    private User getCurrentUser() {
        String email = SecurityContextHolder.getContext()
                .getAuthentication().getName();

        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    // Add income for logged-in user
    public Income addIncome(Income income) {
        income.setUser(getCurrentUser());
        return incomeRepository.save(income);
    }

    // Get only logged-in user's income
    public List<Income> getAllIncome() {
        User user = getCurrentUser();
        return incomeRepository.findByUserId(user.getId());
    }

    // Get income by ID belonging to logged-in user
    public Income getIncomeById(Long id) {
        User user = getCurrentUser();

        return incomeRepository.findByIdAndUserId(id, user.getId())
                .orElseThrow(() -> new RuntimeException("Income not found"));
    }

    // Update only logged-in user's income
    public Income updateIncome(Long id, Income updatedIncome) {
        Income existingIncome = getIncomeById(id);

        existingIncome.setSource(updatedIncome.getSource());
        existingIncome.setAmount(updatedIncome.getAmount());
        existingIncome.setCategory(updatedIncome.getCategory());
        existingIncome.setDate(updatedIncome.getDate());
        existingIncome.setDescription(updatedIncome.getDescription());

        return incomeRepository.save(existingIncome);
    }

    // Delete only logged-in user's income
    public void deleteIncome(Long id) {
        Income existingIncome = getIncomeById(id);
        incomeRepository.delete(existingIncome);
    }
}
