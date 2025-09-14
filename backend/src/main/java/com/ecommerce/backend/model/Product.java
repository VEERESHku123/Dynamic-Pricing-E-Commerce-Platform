package com.ecommerce.backend.model;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Product {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String name;
    private String description;
    private String brand;
    private BigDecimal price;
    private String category;

    @Column(name = "release_date")
    private LocalDate releaseDate;

    private boolean productAvailable;
    private int stockQuantity;
    private int initialStockQuantity; // To track original stock level

    // For demand-based pricing
    private int salesCount; // Track how many times this product has been sold
    private LocalDateTime lastSaleTimestamp; // Last sale time

    // For time-based pricing
    private BigDecimal weekendPriceMultiplier;
    private BigDecimal weekdayPriceMultiplier;
    private BigDecimal happyHourDiscount; // Discount percentage during happy hour
    private LocalTime happyHourStart;
    private LocalTime happyHourEnd;

    private String imageName;
    private String imageType;

    @Lob
    private byte[] imageData;

    // Method to calculate dynamic price
    public BigDecimal calculateDynamicPrice() {
        BigDecimal dynamicPrice = this.price;

        // Apply time-based pricing first
        dynamicPrice = applyTimeBasedPricing(dynamicPrice);

        // Apply demand-based pricing
        dynamicPrice = applyDemandBasedPricing(dynamicPrice);

        return dynamicPrice;
    }

    private BigDecimal applyTimeBasedPricing(BigDecimal currentPrice) {
        LocalDateTime now = LocalDateTime.now();

        // Apply weekend/weekday multiplier
        if (now.getDayOfWeek().getValue() >= 6) { // Saturday or Sunday
            if (weekendPriceMultiplier != null) {
                currentPrice = currentPrice.multiply(weekendPriceMultiplier);
            }
        } else {
            if (weekdayPriceMultiplier != null) {
                currentPrice = currentPrice.multiply(weekdayPriceMultiplier);
            }
        }

        // Apply happy hour discount
        if (happyHourStart != null && happyHourEnd != null && happyHourDiscount != null) {
            LocalTime currentTime = now.toLocalTime();
            if (!currentTime.isBefore(happyHourStart) && !currentTime.isAfter(happyHourEnd)) {
                BigDecimal discountAmount = currentPrice.multiply(happyHourDiscount.divide(BigDecimal.valueOf(100)));
                currentPrice = currentPrice.subtract(discountAmount);
            }
        }

        return currentPrice;
    }

    private BigDecimal applyDemandBasedPricing(BigDecimal currentPrice) {
        if (initialStockQuantity == 0)
            return currentPrice;

        double stockRatio = (double) stockQuantity / initialStockQuantity;

        // Scarcity pricing: increase price when stock is low
        if (stockRatio < 0.2) { // Less than 20% stock remaining
            currentPrice = currentPrice.multiply(BigDecimal.valueOf(1.1)); // 10% increase
        }
        // Clearance pricing: decrease price when stock is high but not selling
        else if (stockRatio > 0.8 && salesCount < 10) {
            currentPrice = currentPrice.multiply(BigDecimal.valueOf(0.9)); // 10% discount
        }

        // Sales velocity pricing
        if (lastSaleTimestamp != null) {
            long hoursSinceLastSale = java.time.Duration.between(lastSaleTimestamp, LocalDateTime.now()).toHours();
            if (hoursSinceLastSale < 24 && salesCount > 20) { // High sales velocity
                currentPrice = currentPrice.multiply(BigDecimal.valueOf(1.05)); // 5% increase
            }
        }

        return currentPrice;
    }
}