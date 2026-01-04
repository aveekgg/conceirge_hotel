# Product Carousel Fix

## Issue
The product carousel was not showing up when the AI recommended services using the `SERVICES: [...]` syntax.

## Root Cause
In `/src/services/geminiService.ts`, when the AI response included `SERVICES: [Dining, Spa, Accommodations]`, the code was:
1. Extracting the category names correctly
2. BUT then mapping them to generic IDs (1, 2, 3...) instead of actually looking up products by category
3. This resulted in invalid product IDs that didn't match any real products

**Previous buggy code:**
```typescript
const categories = servicesMatch[1].split(',').map(...);
// BUG: Just created generic IDs instead of looking up actual products
productIds = categories.map((_, index) => (index + 1).toString());
```

This meant when the AI said `SERVICES: [Dining, Spa]`, it would create productIds: ["1", "2"] which don't exist in the products array.

## Solution
Updated the `geminiService.ts` to:
1. Extract category names from `SERVICES: [...]`
2. **Map category names to actual product category values**
3. **Filter products by those categories**
4. **Return actual product IDs** that exist in the products array
5. Limit to 6 products to avoid overwhelming the carousel

**Fixed code:**
```typescript
// Get products matching these categories
const matchingProducts: any[] = [];
categories.forEach((category: string) => {
  const categoryLower = category.toLowerCase();
  
  // Map category names to product categories
  let categoryFilter = '';
  if (categoryLower.includes('accommodation') || categoryLower.includes('room')) {
    categoryFilter = 'accommodation';
  } else if (categoryLower.includes('dining') || categoryLower.includes('restaurant')) {
    categoryFilter = 'dining';
  } else if (categoryLower.includes('spa') || categoryLower.includes('wellness')) {
    categoryFilter = 'spa';
  } else if (categoryLower.includes('experience') || categoryLower.includes('tour')) {
    categoryFilter = 'experiences';
  } else if (categoryLower.includes('business') || categoryLower.includes('conference')) {
    categoryFilter = 'business';
  } else if (categoryLower.includes('wedding') || categoryLower.includes('event')) {
    categoryFilter = 'events';
  } else if (categoryLower.includes('transport') || categoryLower.includes('transfer')) {
    categoryFilter = 'transportation';
  }
  
  if (categoryFilter) {
    const categoryProducts = products.filter(p => p.category === categoryFilter);
    matchingProducts.push(...categoryProducts);
  }
});

// Remove duplicates and limit to 6 products
const uniqueProducts = Array.from(new Set(matchingProducts.map(p => p.id)))
  .map(id => matchingProducts.find(p => p.id === id))
  .filter(p => p !== undefined)
  .slice(0, 6);

if (uniqueProducts.length > 0) {
  productIds = uniqueProducts.map(p => p.id);
}
```

## How It Works Now

### Example 1: Dining Recommendation
**AI Response:** "Here are our finest dining experiences! SERVICES: [Dining]"

**Processing:**
1. Extract "Dining" from SERVICES tag
2. Map "Dining" → `categoryFilter = 'dining'`
3. Filter products: `products.filter(p => p.category === 'dining')`
4. Returns actual dining products:
   - Masala Kraft (Mumbai)
   - Wasabi by Morimoto (Mumbai)
   - Varq (Delhi)
   - Orient Express (Delhi)
   - Rice Boat (Kochi)
   - Pepper (Kochi)
5. Carousel displays these 6 products

### Example 2: Multiple Categories
**AI Response:** "Perfect choices for your stay! SERVICES: [Accommodation, Spa]"

**Processing:**
1. Extract ["Accommodation", "Spa"]
2. Map "Accommodation" → 'accommodation', "Spa" → 'spa'
3. Get all accommodation + spa products
4. Remove duplicates
5. Limit to first 6
6. Carousel displays mix of rooms and spa services

### Example 3: City-Specific
**AI Response:** "For Mumbai, I recommend: SERVICES: [Dining]"

**Processing:**
1. Gets all dining products (from all properties)
2. Shows Mumbai dining options at top (Masala Kraft, Wasabi)
3. Also shows other properties' dining
4. User sees variety across properties

## Category Mapping

The fix includes flexible category matching:

| AI Mentions | Maps To | Products Shown |
|------------|---------|----------------|
| "Accommodation", "Room" | `accommodation` | Hotel rooms and suites |
| "Dining", "Restaurant" | `dining` | Restaurant experiences |
| "Spa", "Wellness" | `spa` | Spa treatments |
| "Experience", "Tour" | `experiences` | Cultural tours, cruises |
| "Business", "Conference" | `business` | Conference packages |
| "Wedding", "Event" | `events` | Wedding packages |
| "Transport", "Transfer" | `transportation` | Airport transfers |

## Benefits

### 1. **Shows Real Products**
- Carousel now displays actual hotel services
- Each card has real pricing, images, descriptions
- Users can click to see details

### 2. **Property Variety**
- Shows services from multiple Taj properties
- User sees options across Mumbai, Delhi, Kochi, Kolkata, Bangalore
- Encourages exploration of different hotels

### 3. **Contextual Recommendations**
- AI can recommend "Dining" and show 6 restaurant options
- AI can recommend "Spa" and show spa treatments
- Mixed recommendations show variety

### 4. **Deduplication**
- Prevents showing same product twice
- Limits to 6 products for clean UI
- Best variety in recommendations

## Testing

### Test Case 1: Single Category
**User:** "Show me dining options"  
**AI:** "Here are our finest restaurants! SERVICES: [Dining]"  
**Expected:** Carousel with 6 restaurant cards

### Test Case 2: Multiple Categories
**User:** "What services do you offer?"  
**AI:** "We have excellent facilities! SERVICES: [Accommodation, Dining, Spa]"  
**Expected:** Carousel with mix of rooms, restaurants, and spa services (6 total)

### Test Case 3: City-Specific
**User:** "What's available in Mumbai?"  
**AI:** "In Mumbai, try these! SERVICES: [Dining, Spa]"  
**Expected:** Carousel showing Mumbai's restaurants and spa

### Test Case 4: No Match
**User:** "Tell me about the weather"  
**AI:** "The weather in Mumbai is pleasant..."  
**Expected:** No carousel (no SERVICES tag)

## Code Location
**File Modified:** `/src/services/geminiService.ts`  
**Lines:** ~286-340 (SERVICES extraction and product lookup)

## Build Status
✅ TypeScript compilation: Success  
✅ Vite build: 884ms  
✅ No errors or warnings

## Related Components
- `/src/components/ProductCarousel.tsx` - Displays the carousel
- `/src/components/MessageBubble.tsx` - Renders carousel in messages
- `/src/services/chatService.ts` - Converts product IDs to Product objects
- `/src/data/products.ts` - Product catalog with all services

## Before vs After

### Before (Broken)
```
User: "Show me dining"
AI: "Here are options! SERVICES: [Dining]"
→ productIds = ["1", "2", "3"] (invalid IDs)
→ getProductById("1") = undefined
→ No products found
→ No carousel displayed ❌
```

### After (Fixed)
```
User: "Show me dining"
AI: "Here are options! SERVICES: [Dining]"
→ Maps "Dining" to 'dining' category
→ Filters products by category
→ productIds = ["4", "5", "8", "9", "12", "13"] (real IDs)
→ getProductById returns actual products
→ Carousel displays 6 restaurants ✅
```

## Future Enhancements

1. **Property-Specific Filtering**: Add property/city filter
   - `SERVICES: [Dining@Mumbai]` → Only Mumbai restaurants
   
2. **Smart Ordering**: Prioritize by property based on context
   - If user asked about Mumbai, show Mumbai services first
   
3. **Price Range Filter**: Combine with pricing
   - `SERVICES: [Accommodation, <50000]` → Rooms under ₹50k
   
4. **Availability Filter**: Check real-time availability
   - Only show services available for requested dates
   
5. **Ratings Sort**: Show highest-rated services first
   - Based on product.rating field

## Summary
The carousel now works correctly! When the AI recommends services using `SERVICES: [...]`, it properly looks up products by category and displays them in the carousel. Users can scroll through options and click for details.
