package com.ecommerce.backend.service;

import java.io.IOException;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.ecommerce.backend.model.Product;
import com.ecommerce.backend.repositry.ProductRepo;


@Service
public class ProductService {
    @Autowired
    private ProductRepo repo;
    
    public List<Product> getAllProducts() {
       return repo.findAll();
    }

    public Product getProductById(int id) {
       return repo.findById(id).orElse(null);
    }

    public Product addProduct(Product product, MultipartFile imageFile) throws IOException {
        product.setImageName(imageFile.getOriginalFilename());
        product.setImageType(imageFile.getContentType());
        product.setImageData(imageFile.getBytes());
        product.setInitialStockQuantity(product.getStockQuantity()); // Set initial stock
        product.setSalesCount(0); // Initialize sales count
        return repo.save(product);
    }

    public Product updateProduct(int id, Product product, MultipartFile imageFile) throws IOException {
        // Get existing product to preserve some fields
        Product existingProduct = getProductById(id);
        if (existingProduct != null) {
            product.setId(id);
            product.setInitialStockQuantity(existingProduct.getInitialStockQuantity());
            product.setSalesCount(existingProduct.getSalesCount());
            product.setLastSaleTimestamp(existingProduct.getLastSaleTimestamp());
        }
        
        product.setImageName(imageFile.getOriginalFilename());
        product.setImageData(imageFile.getBytes());
        product.setImageType(imageFile.getContentType());
        return repo.save(product);
    }

    public void deleteProduct(int id) {
        repo.deleteById(id);
    }

    public List<Product> searchProducts(String keyword) {
        return repo.searchProducts(keyword);
    }

    public Product saveProduct(Product product) {
        return repo.save(product);
    }
}