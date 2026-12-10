# Sauce Demo Playwright Test Scenarios

## Application Overview

Two focused Playwright test scenarios for https://sauce-demo.myshopify.com/: a product-to-cart happy path and a storefront search happy path with result validation.

## Test Scenarios

### 1. Sauce Demo storefront

**Seed:** `https://sauce-demo.myshopify.com/`

#### 1.1. Add a Grey jacket to the cart

**File:** `tests/sauce-demo/product-cart.spec.ts`

**Steps:**
  1. Start from a fresh browser session and navigate to https://sauce-demo.myshopify.com/.
    - expect: The Sauce Demo home page loads.
    - expect: The catalogue shows Grey jacket, Noir jacket, and Striped top.
  2. Open the Grey jacket product from the home page.
    - expect: The browser navigates to /collections/frontpage/products/grey-jacket.
    - expect: The page title and heading show Grey jacket.
    - expect: The price £55.00 and Add to Cart button are visible.
  3. Click Add to Cart.
    - expect: The cart count in the header changes from My Cart (0) to My Cart (1).
    - expect: No error or empty-cart message is shown.
  4. Click Check Out or the cart link.
    - expect: The Grey jacket appears in the cart and the cart quantity is 1.
    - expect: The cart total reflects the Grey jacket price of £55.00.

#### 1.2. Search for a valid product

**File:** `tests/sauce-demo/store-search.spec.ts`

**Steps:**
  1. Start from a fresh browser session and navigate to https://sauce-demo.myshopify.com/.
    - expect: The Sauce Demo home page loads.
    - expect: The header search textbox is visible.
  2. Enter Grey jacket in the header search textbox and press Enter.
    - expect: The browser navigates to /search with query parameters containing Grey+jacket.
    - expect: The page heading shows Search Results.
    - expect: The text Showing results for Grey jacket is visible.
    - expect: Two related product results are displayed: Grey jacket and Noir jacket.
  3. Open the Grey jacket result.
    - expect: The browser navigates to the Grey jacket product page.
    - expect: The Grey jacket heading and £55.00 price are visible.
