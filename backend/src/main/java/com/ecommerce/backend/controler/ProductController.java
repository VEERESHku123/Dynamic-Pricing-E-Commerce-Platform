package com.ecommerce.backend.controler;

import java.io.IOException;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.ecommerce.backend.model.Product;
import com.ecommerce.backend.service.PricingService;
import com.ecommerce.backend.service.ProductService;

@RestController
@CrossOrigin
@RequestMapping("/api")
public class ProductController {
    @Autowired
    private ProductService service;
    
    @Autowired
    private PricingService pricingService;

    // Helper method to round up price to nearest 5, 10, or 99
    private BigDecimal roundPrice(BigDecimal price) {
        if (price == null) {
            return BigDecimal.ZERO;
        }
        
        // Round to nearest whole number first
        BigDecimal rounded = price.setScale(0, RoundingMode.HALF_UP);
        
        // Apply common retail pricing strategies
        BigDecimal remainder = rounded.remainder(BigDecimal.TEN);
        
        if (remainder.compareTo(BigDecimal.ZERO) == 0) {
            // Already ends with 0 (e.g., 100, 200)
            return rounded;
        } else if (remainder.compareTo(new BigDecimal("5")) <= 0) {
            // Round to nearest 5 (e.g., 95, 195)
            return rounded.subtract(remainder).add(new BigDecimal("5"));
        } else {
            // Round to nearest 99 (e.g., 99, 199) for psychological pricing
            return rounded.subtract(remainder).add(new BigDecimal("9"));
        }
    }

    @GetMapping("/products")
    public ResponseEntity<List<Product>> getAllProducts() {
        List<Product> products = service.getAllProducts().stream()
            .map(product -> {
                // Create a copy with dynamic pricing for display
                Product displayProduct = new Product();
                displayProduct.setId(product.getId());
                displayProduct.setName(product.getName());
                displayProduct.setDescription(product.getDescription());
                displayProduct.setBrand(product.getBrand());
                
                // Calculate dynamic price and round it
                BigDecimal dynamicPrice = product.calculateDynamicPrice();
                BigDecimal roundedPrice = roundPrice(dynamicPrice);
                displayProduct.setPrice(roundedPrice); // Rounded dynamic price
                
                displayProduct.setCategory(product.getCategory());
                displayProduct.setReleaseDate(product.getReleaseDate());
                displayProduct.setProductAvailable(product.isProductAvailable());
                displayProduct.setStockQuantity(product.getStockQuantity());
                displayProduct.setImageName(product.getImageName());
                displayProduct.setImageType(product.getImageType());
                displayProduct.setImageData(product.getImageData());
                return displayProduct;
            })
            .collect(Collectors.toList());
        
        return new ResponseEntity<>(products, HttpStatus.OK);
    }

    @GetMapping("/product/{id}")
    public ResponseEntity<Product> getProductById(@PathVariable int id) {
        Product product = service.getProductById(id);
        if (product != null) {
            // Return product with dynamic pricing
            Product displayProduct = new Product();
            displayProduct.setId(product.getId());
            displayProduct.setName(product.getName());
            displayProduct.setDescription(product.getDescription());
            displayProduct.setBrand(product.getBrand());
            
            // Calculate dynamic price and round it
            BigDecimal dynamicPrice = product.calculateDynamicPrice();
            BigDecimal roundedPrice = roundPrice(dynamicPrice);
            displayProduct.setPrice(roundedPrice); // Rounded dynamic price
            
            displayProduct.setCategory(product.getCategory());
            displayProduct.setReleaseDate(product.getReleaseDate());
            displayProduct.setProductAvailable(product.isProductAvailable());
            displayProduct.setStockQuantity(product.getStockQuantity());
            displayProduct.setImageName(product.getImageName());
            displayProduct.setImageType(product.getImageType());
            displayProduct.setImageData(product.getImageData());
            
            return new ResponseEntity<>(displayProduct, HttpStatus.OK);
        } else {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }

    @PostMapping("/product/{id}/sale")
    public ResponseEntity<String> recordSale(@PathVariable int id, @RequestParam int quantity, @RequestParam BigDecimal salePrice) {
        pricingService.recordSale(id, quantity, salePrice);
        return new ResponseEntity<>("Sale recorded successfully", HttpStatus.OK);
    }

    @GetMapping("/product/{id}/sales-velocity")
    public ResponseEntity<Double> getSalesVelocity(@PathVariable int id, @RequestParam(defaultValue = "24") int hours) {
        double velocity = pricingService.getSalesVelocity(id, hours);
        return new ResponseEntity<>(velocity, HttpStatus.OK);
    }

    @PostMapping("/product")
    public ResponseEntity<?> addProduct(@RequestPart Product product, @RequestPart MultipartFile imageFile) {
        try {
            Product product1 = service.addProduct(product, imageFile);
            return new ResponseEntity<>(product1, HttpStatus.CREATED);
        } catch (IOException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @GetMapping("/product/{productId}/image")
    public ResponseEntity<byte[]> getProductImageById(@PathVariable int productId) {
        Product product = service.getProductById(productId);
        if (product != null && product.getImageData() != null) {
            byte[] imageFile = product.getImageData();
            return ResponseEntity.ok().body(imageFile);
        } else {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }

    @PutMapping("/product/{id}")
    public ResponseEntity<String> updateProduct(@PathVariable int id, @RequestPart Product product,
            @RequestPart MultipartFile imageFile) throws IOException {
        Product product1 = service.updateProduct(id, product, imageFile);
        if (product1 != null) {
            return new ResponseEntity<>("Updated", HttpStatus.OK);
        } else {
            return new ResponseEntity<>("Failed to Update", HttpStatus.BAD_REQUEST);
        }
    }

    @DeleteMapping("/product/{id}")
    public ResponseEntity<String> deleteProduct(@PathVariable int id) {
        Product product = service.getProductById(id);
        if (product != null) {
            service.deleteProduct(id);
            return new ResponseEntity<>("Product Deleted ", HttpStatus.OK);
        } else {
            return new ResponseEntity<>("Product Not Found", HttpStatus.NOT_FOUND);
        }
    }

    @GetMapping("/products/search")
    public ResponseEntity<List<Product>> searchProducts(@RequestParam("keyword") String keyword) {
        if (keyword == null || keyword.trim().isEmpty()) {
            return ResponseEntity.badRequest().build();
        }
        List<Product> products = service.searchProducts(keyword);
        return new ResponseEntity<>(products, HttpStatus.OK);
    }
}