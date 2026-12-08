package lk.smartify.model;

import java.util.List;

public class Product {

    private String productId;
    private String productName;
    private String productDescription;
    private List<String> productImagesUrl;
    private String brandId;
    private String categoryId;
    private List<String> colors;
    private List<Variant> variants;

    public static class Variant {
        private String ramAndStorage;
        private double price;
        private int stockCount;

        public String getRamAndStorage() { return ramAndStorage; }
        public void setRamAndStorage(String ramAndStorage) { this.ramAndStorage = ramAndStorage; }

        public double getPrice() { return price; }
        public void setPrice(double price) { this.price = price; }

        public int getStockCount() { return stockCount; }
        public void setStockCount(int stockCount) { this.stockCount = stockCount; }
    }

    // getters & setters

    public String getProductId() { return productId; }
    public void setProductId(String productId) { this.productId = productId; }

    public String getProductName() { return productName; }
    public void setProductName(String productName) { this.productName = productName; }

    public String getProductDescription() { return productDescription; }
    public void setProductDescription(String productDescription) { this.productDescription = productDescription; }

    public List<String> getProductImagesUrl() { return productImagesUrl; }
    public void setProductImagesUrl(List<String> productImagesUrl) { this.productImagesUrl = productImagesUrl; }

    public String getBrandId() { return brandId; }
    public void setBrandId(String brandId) { this.brandId = brandId; }

    public String getCategoryId() { return categoryId; }
    public void setCategoryId(String categoryId) { this.categoryId = categoryId; }

    public List<String> getColors() { return colors; }
    public void setColors(List<String> colors) { this.colors = colors; }

    public List<Variant> getVariants() { return variants; }
    public void setVariants(List<Variant> variants) { this.variants = variants; }
}