package com.ecommerce.backend.repositry;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.ecommerce.backend.model.ProductSale;

@Repository
public interface ProductSaleRepo extends JpaRepository<ProductSale, Long> {
    
    List<ProductSale> findByProductId(int productId);
    
    @Query("SELECT COUNT(ps) FROM ProductSale ps WHERE ps.product.id = :productId AND ps.saleTimestamp >= :startDate")
    Long countSalesSince(@Param("productId") int productId, @Param("startDate") LocalDateTime startDate);
    
    @Query("SELECT SUM(ps.quantity) FROM ProductSale ps WHERE ps.product.id = :productId")
    Long getTotalSalesQuantity(@Param("productId") int productId);
}