package lk.smartify.model;

public class Brand {

    private String brandId;
    private String brandName;
    private String brandImageUrl;
    private String categoryId;

    public Brand() {
    }

    public Brand(String brandId, String brandName, String brandImageUrl, String categoryId) {
        this.brandId = brandId;
        this.brandName = brandName;
        this.brandImageUrl = brandImageUrl;
        this.categoryId = categoryId;
    }

    public String getBrandId() {
        return brandId;
    }

    public void setBrandId(String brandId) {
        this.brandId = brandId;
    }

    public String getBrandName() {
        return brandName;
    }

    public void setBrandName(String brandName) {
        this.brandName = brandName;
    }

    public String getBrandImageUrl() {
        return brandImageUrl;
    }

    public void setBrandImageUrl(String brandImageUrl) {
        this.brandImageUrl = brandImageUrl;
    }

    public String getCategoryId() {
        return categoryId;
    }

    public void setCategoryId(String categoryId) {
        this.categoryId = categoryId;
    }
}