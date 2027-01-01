
package com.shruti.SpendWise.repository;

import com.shruti.SpendWise.entity.Budget;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface BudgetRepository extends JpaRepository<Budget, Long> {

    List<Budget> findByMonthAndYear(Integer month, Integer year);

    List<Budget> findByUserId(Long userId);

    List<Budget> findByUserIdAndMonthAndYear(
            Long userId, Integer month, Integer year);

    Optional<Budget> findByIdAndUserId(Long id, Long userId);

}
