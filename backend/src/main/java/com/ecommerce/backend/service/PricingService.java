package com.ecommerce.backend.service;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import com.ecommerce.backend.model.Product;
import com.ecommerce.backend.model.ProductSale;
import com.ecommerce.backend.repositry.ProductSaleRepo;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class PricingService {
    
    @Autowired
    private ProductService productService;
    
    @Autowired
    private ProductSaleRepo productSaleRepo; 
    
    // Update prices every hour
    @Scheduled(fixedRate = 3600000) // 1 hour in milliseconds
    public void updateDynamicPrices() {
        List<Product> products = productService.getAllProducts();
        
        for (Product product : products) {
            BigDecimal dynamicPrice = product.calculateDynamicPrice();
            
            // Only update if price has changed significantly (more than 1%)
            BigDecimal currentPrice = product.getPrice();
            BigDecimal priceDifference = dynamicPrice.subtract(currentPrice).abs();
            BigDecimal percentageDifference = priceDifference.divide(currentPrice, 2, BigDecimal.ROUND_HALF_UP);
            
            if (percentageDifference.compareTo(BigDecimal.valueOf(0.01)) > 0) {
                product.setPrice(dynamicPrice);
                productService.saveProduct(product);
            }
        }
    }
    
    public void recordSale(int productId, int quantity, BigDecimal salePrice) {
        Product product = productService.getProductById(productId);
        if (product != null) {
            // Update sales count and stock
            product.setSalesCount(product.getSalesCount() + 1);
            product.setStockQuantity(product.getStockQuantity() - quantity);
            product.setLastSaleTimestamp(LocalDateTime.now());
            
            // Record the sale
            ProductSale sale = new ProductSale();
            sale.setProduct(product);
            sale.setQuantity(quantity);
            sale.setSalePrice(salePrice);
            sale.setSaleTimestamp(LocalDateTime.now());
            
            productSaleRepo.save(sale);
            productService.saveProduct(product);
        }
    }
    
    public double getSalesVelocity(int productId, int hours) {
        LocalDateTime startTime = LocalDateTime.now().minusHours(hours);
        Long salesCount = productSaleRepo.countSalesSince(productId, startTime);
        return salesCount / (double) hours;
    }
}