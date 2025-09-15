import React, { useState } from "react";
import axios from "axios";

const AddProduct = () => {
  const [product, setProduct] = useState({
    name: "",
    brand: "",
    description: "",
    price: "",
    category: "",
    stockQuantity: "",
    initialStockQuantity: "",
    releaseDate: "",
    productAvailable: false,
    weekendPriceMultiplier: "",
    weekdayPriceMultiplier: "",
    happyHourDiscount: "",
    happyHourStart: "",
    happyHourEnd: ""
  });
  const [image, setImage] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProduct((prevProduct) => ({
      ...prevProduct,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const submitHandler = async (event) => {
    event.preventDefault();

    const formData = new FormData();

    // Prepare the product object with correct data types
    const finalProduct = {
      ...product,
      price: parseFloat(product.price),
      stockQuantity: parseInt(product.stockQuantity),
      initialStockQuantity: parseInt(product.initialStockQuantity || product.stockQuantity),
      productAvailable: Boolean(product.productAvailable),
      weekendPriceMultiplier: product.weekendPriceMultiplier ? parseFloat(product.weekendPriceMultiplier) : null,
      weekdayPriceMultiplier: product.weekdayPriceMultiplier ? parseFloat(product.weekdayPriceMultiplier) : null,
      happyHourDiscount: product.happyHourDiscount ? parseFloat(product.happyHourDiscount) : null,
      happyHourStart: product.happyHourStart || null,
      happyHourEnd: product.happyHourEnd || null
    };

    formData.append("imageFile", image);
    formData.append(
      "product",
      new Blob([JSON.stringify(finalProduct)], { type: "application/json" })
    );

    try {
      const response = await axios.post("http://localhost:9090/api/product", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      console.log("Product added successfully:", response.data);
      alert("Product added successfully!");
    } catch (error) {
      console.error("Error adding product:", error.response?.data || error.message);
      alert("Error adding product: " + (error.response?.data || error.message));
    }
  };

  return (
    <div className="container">
      <div className="center-container">
        <form className="row g-3 pt-5" onSubmit={submitHandler}>
          <div className="col-md-6">
            <label className="form-label"><h6>Name</h6></label>
            <input
              type="text"
              className="form-control"
              placeholder="Product Name"
              name="name"
              value={product.name}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="col-md-6">
            <label className="form-label"><h6>Brand</h6></label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter your Brand"
              name="brand"
              value={product.brand}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="col-12">
            <label className="form-label"><h6>Description</h6></label>
            <input
              type="text"
              className="form-control"
              placeholder="Add product description"
              name="description"
              value={product.description}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="col-5">
            <label className="form-label"><h6>Price (in ₹)</h6></label>
            <input
              type="number"
              className="form-control"
              placeholder="Eg: ₹1000"
              name="price"
              value={product.price}
              onChange={handleInputChange}
              required
            />
          </div>


          <div className="col-md-6">
            <label className="form-label"><h6>Category</h6></label>
            <select
              className="form-select"
              name="category"
              value={product.category}
              onChange={handleInputChange}
              required
            >
              <option value="">Select category</option>
              <option value="Laptop">Laptop</option>
              <option value="Headphone">Headphone</option>
              <option value="Mobile">Mobile</option>
              <option value="Electronics">Electronics</option>
              <option value="Toys">Toys</option>
              <option value="Fashion">Fashion</option>
            </select>
          </div>

          <div className="col-md-4">
            <label className="form-label"><h6>Stock Quantity</h6></label>
            <input
              type="number"
              className="form-control"
              placeholder="Stock Remaining"
              name="stockQuantity"
              value={product.stockQuantity}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="col-md-4">
            <label className="form-label"><h6>Initial Stock Quantity</h6></label>
            <input
              type="number"
              className="form-control"
              placeholder="Initial Stock"
              name="initialStockQuantity"
              value={product.initialStockQuantity}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="col-md-4">
            <label className="form-label"><h6>Release Date</h6></label>
            <input
              type="date"
              className="form-control"
              name="releaseDate"
              value={product.releaseDate}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="col-md-4">
            <label className="form-label"><h6>Weekend Price Multiplier</h6></label>
            <input
              type="number"
              step="0.01"
              className="form-control"
              placeholder="Eg: 1.1 for 10% increase"
              name="weekendPriceMultiplier"
              value={product.weekendPriceMultiplier}
              onChange={handleInputChange}
            />
          </div>

          <div className="col-md-4">
            <label className="form-label"><h6>Weekday Price Multiplier</h6></label>
            <input
              type="number"
              step="0.01"
              className="form-control"
              placeholder="Eg: 0.9 for 10% discount"
              name="weekdayPriceMultiplier"
              value={product.weekdayPriceMultiplier}
              onChange={handleInputChange}
            />
          </div>

          <div className="col-md-4">
            <label className="form-label"><h6>Happy Hour Discount (%)</h6></label>
            <input
              type="number"
              step="0.1"
              className="form-control"
              placeholder="Eg: 15 for 15% discount"
              name="happyHourDiscount"
              value={product.happyHourDiscount}
              onChange={handleInputChange}
            />
          </div>

          <div className="col-md-4">
            <label className="form-label"><h6>Happy Hour Start</h6></label>
            <input
              type="time"
              className="form-control"
              name="happyHourStart"
              value={product.happyHourStart}
              onChange={handleInputChange}
            />
          </div>

          <div className="col-md-4">
            <label className="form-label"><h6>Happy Hour End</h6></label>
            <input
              type="time"
              className="form-control"
              name="happyHourEnd"
              value={product.happyHourEnd}
              onChange={handleInputChange}
            />
          </div>

          <div className="col-md-4">
            <label className="form-label"><h6>Image</h6></label>
            <input
              className="form-control"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              required
            />
          </div>

          <div className="col-12">
            <div className="form-check">
              <input
                className="form-check-input"
                type="checkbox"
                name="productAvailable"
                id="gridCheck"
                checked={product.productAvailable}
                onChange={(e) =>
                  setProduct({ ...product, productAvailable: e.target.checked })
                }
              />
              <label className="form-check-label" htmlFor="gridCheck">
                Product Available
              </label>
            </div>
          </div>

          <div className="col-12">
            <button type="submit" className="btn btn-primary">
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;