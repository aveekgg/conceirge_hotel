# 🏨 Luxury Concierge Response System

## Philosophy: Elegance Over Force-Fitting

The Taj Hotels AI Concierge uses **intelligent, context-aware responses** that combine text, quick replies, and carousels **only when appropriate** - mimicking how a luxury concierge would naturally guide guests.

---

## Response Components

### 1. **Text** (Always Present)
- Warm, conversational, elegant language
- Provides context and guidance
- Never robotic or templated

### 2. **Quick Replies** (For Navigation)
- Clickable buttons for clear choices
- Used for: cities, yes/no, categories, next steps
- Max 2-5 options, under 15 characters each
- Examples: `["Mumbai", "Delhi", "Kochi"]` or `["Reserve Now", "Ask More"]`

### 3. **Services Carousel** (Only When Visual Browsing Adds Value)
- Shows actual products/services with images and pricing
- Used for: rooms, restaurants, spa treatments, experiences
- **NOT used for**: simple questions, information requests, location selection
- Auto-filtered by city when known

### 4. **Images** (Future Enhancement)
- Single showcase images for ambiance
- Coming soon

---

## Conversation Patterns

### ✅ **PATTERN 1: Location Discovery** (Text + Quick Replies Only)
**Use Case:** User wants to book but hasn't specified location

**Example:**
```
User: "I want to book a hotel"
AI: "I'd be delighted to assist with your reservation. We have magnificent properties in five cities across India. Which destination interests you?"
QUICK_REPLIES: ["Mumbai", "Delhi", "Kochi", "Kolkata", "Bangalore"]
```

**What Shows:**
- ✅ Text message
- ✅ 5 city buttons
- ❌ NO carousel (just asking location)

---

### ✅ **PATTERN 2: Spa Inquiry** (Text + Quick Replies Only)
**Use Case:** User interested in spa without specifying property

**Example:**
```
User: "I want to book a spa treatment"
AI: "Wonderful! Our spas offer world-class wellness experiences. Which property will you be visiting?"
QUICK_REPLIES: ["Taj Mahal Palace Mumbai", "Taj Palace Delhi", "Taj Malabar Kochi", "Taj Bengal Kolkata", "Taj West End Bangalore"]
```

**What Shows:**
- ✅ Text message
- ✅ 5 property buttons (full names)
- ❌ NO carousel (waiting for property selection)

---

### ✅ **PATTERN 3: Dining Discovery** (Two-Step Process)

**Step 1: Ask Location**
```
User: "Show me dining options"
AI: "Our restaurants are exceptional. Which property are you at?"
QUICK_REPLIES: ["Mumbai", "Delhi", "Kochi", "Kolkata", "Bangalore"]
```
- ✅ Text + Quick Replies
- ❌ NO carousel yet

**Step 2: Show City-Specific Restaurants**
```
User: *clicks "Mumbai"*
AI: "At Taj Mahal Palace, we have exquisite dining. What cuisine interests you?"
SERVICES: [Dining]
QUICK_REPLIES: ["Contemporary Indian", "Japanese", "Tell Me More"]
```
- ✅ Text message
- ✅ Quick replies with cuisine options
- ✅ **Carousel showing:** Masala Kraft (₹8.5k), Wasabi by Morimoto (₹12k), Golden Dragon
- 🎯 Filtered to Mumbai only

---

### ✅ **PATTERN 4: Accommodation Browse** (Text + Carousel)
**Use Case:** User ready to see room options in specific city

**Example:**
```
User: "Show me rooms in Delhi"
AI: "Taj Palace Delhi offers sophisticated accommodations. Here are your options:"
SERVICES: [Accommodation]
QUICK_REPLIES: ["Reserve Luxury Room", "Reserve Heritage Suite", "Compare Properties"]
```

**What Shows:**
- ✅ Text message
- ✅ Action-oriented quick replies
- ✅ **Carousel showing:** Luxury Room (₹28k), Heritage Suite (₹150k), Presidential Suite
- 🎯 Delhi properties only

---

### ✅ **PATTERN 5: Spa at Specific Property** (Text + Carousel)
**Use Case:** Location + category known, ready to browse

**Example:**
```
User: "Spa treatments in Bangalore"
AI: "Jiva Grande Spa is our sanctuary in lush gardens. Here are our signature treatments:"
SERVICES: [Spa]
QUICK_REPLIES: ["Book 90min Session", "Full Day Experience", "Ask Questions"]
```

**What Shows:**
- ✅ Text with spa description
- ✅ Duration-based quick replies
- ✅ **Carousel showing:** 60min Treatment (₹9.5k), 90min Signature (₹18k), 120min Royal Wellness (₹35k)
- 🎯 Bangalore spa only

---

### ✅ **PATTERN 6: Simple Information** (Text + Quick Replies Only)
**Use Case:** Answering questions about amenities, policies

**Example:**
```
User: "What's included in the room?"
AI: "Our rooms include premium amenities: high-speed WiFi, marble bathrooms, 24-hour butler service, premium toiletries, and minibar. Would you like to reserve?"
QUICK_REPLIES: ["Yes, Reserve", "See More Rooms", "Ask About Dining"]
```

**What Shows:**
- ✅ Text answer
- ✅ Next-step quick replies
- ❌ NO carousel (just information)

---

### ✅ **PATTERN 7: Experience Inquiry** (Text + Carousel)
**Use Case:** User browsing activities

**Example:**
```
User: "What activities are available?"
AI: "We offer curated experiences to immerse you in local culture:"
SERVICES: [Experiences]
QUICK_REPLIES: ["Book Experience", "See Spa Options", "Dining Recommendations"]
```

**What Shows:**
- ✅ Text introduction
- ✅ Navigation quick replies
- ✅ **Carousel showing:** Heritage Walk (₹6k), Food Tour (₹9k), Sunset Cruise (₹18k)

---

## Decision Logic

### 🎯 Use ONLY Text + Quick Replies When:
- ❓ Initial location discovery ("Which city?")
- 🏨 Property selection without needing visuals
- ✅ Simple yes/no questions
- 📋 Providing information about amenities/policies
- 💬 Asking clarifying questions
- 🔍 Follow-up questions

### 🎯 Use Text + Quick Replies + Carousel When:
- 🛏️ Showing room options (visual choice matters)
- 🍽️ Browsing restaurants (photos + prices help)
- 💆 Spa treatment selection (duration + type visible)
- 🎭 Experience booking (visual appeal important)
- 📍 After location is known and showing category options
- 💎 When guest is ready to browse and compare

### ❌ NEVER Use Carousel When:
- Just asking "which city?"
- Simple information requests ("What time is checkout?")
- Confirmation questions ("Shall I book this?")
- Follow-up clarifications
- Policy explanations

---

## City Detection & Auto-Filtering

### How It Works:
1. **Continuous Monitoring:** System scans conversation history + current message for city mentions
2. **Persistent Filter:** Once city detected, ALL future carousels auto-filter to that city
3. **Smart Matching:** Detects variations (Bengaluru/Bangalore, Calcutta/Kolkata, Cochin/Kochi)
4. **Context Aware:** Filter persists through conversation until user mentions different city

### Example Flow:
```
User: "Tell me about your properties"
AI: "We have 5 magnificent properties. Which city interests you?"
QUICK_REPLIES: ["Mumbai", "Delhi", "Kochi", "Kolkata", "Bangalore"]
(NO carousel - just location question)

User: *clicks "Mumbai"*
🔍 System detects: cityFilter = 'mumbai'

AI: "Taj Mahal Palace overlooks the Gateway of India. What interests you?"
QUICK_REPLIES: ["Rooms", "Dining", "Spa", "Experiences"]
SERVICES: [Accommodation]
→ Carousel shows ONLY Mumbai rooms (auto-filtered)

User: "Show me spa options"
AI: "Our Jiva Spa offers authentic Indian wellness:"
SERVICES: [Spa]
→ Carousel shows ONLY Mumbai spa (filter persists!)

User: "What about Delhi restaurants?"
🔍 System updates: cityFilter = 'delhi'

AI: "Taj Palace Delhi has exceptional dining:"
SERVICES: [Dining]
→ Carousel shows ONLY Delhi restaurants (filter updated)
```

---

## Quick Reply Best Practices

### ✅ DO:
- Keep SHORT (max 15 characters)
- Use elegant language: "Reserve Now" not "Book"
- Provide 2-5 options maximum
- Match natural user language
- Include next logical steps

### ❌ DON'T:
- Use jargon or abbreviations
- Provide too many options (overwhelm)
- Use generic text ("Click here")
- Include punctuation in buttons
- Make buttons too long

### Examples:
**Good Quick Replies:**
- `["Mumbai", "Delhi", "Kochi"]` - Clear cities
- `["Reserve Now", "See More", "Ask Questions"]` - Action-oriented
- `["Yes, Book It", "Tell Me More"]` - Natural language
- `["Indian", "Japanese", "European"]` - Clean categories

**Bad Quick Replies:**
- `["Click here to see Mumbai properties"]` - Too long
- `["LOC1", "LOC2", "LOC3"]` - Unclear abbreviations
- `["Maybe", "I don't know", "Perhaps", "Not sure", "Could be", "Possibly"]` - Too many
- `["Book now!", "Reserve?", "Check it out..."]` - Inconsistent punctuation

---

## Service Categories

### Available Categories for SERVICES: [...] Tag:
1. **Accommodation** - Rooms, suites, presidential suites
2. **Dining** - Restaurants, fine dining, specialty cuisine
3. **Spa** - Wellness treatments, massages, Ayurveda
4. **Experiences** - Cultural tours, culinary experiences, activities
5. **Wellness** - Fitness, yoga, holistic health
6. **Business** - Meeting rooms, conference facilities
7. **Events** - Weddings, celebrations, private events
8. **Transportation** - Airport transfers, chauffeur services

---

## Technical Implementation

### AI Response Format:
```typescript
// Text is always present
"I'd be delighted to assist..."

// Quick Replies (when navigation needed)
QUICK_REPLIES: ["Mumbai", "Delhi", "Kochi", "Kolkata", "Bangalore"]

// Services Carousel (only when visual browsing adds value)
SERVICES: [Accommodation]  // Shows accommodation carousel
SERVICES: [Dining]         // Shows dining carousel
SERVICES: [Spa]            // Shows spa carousel
SERVICES: [Experiences]    // Shows experiences carousel
```

### Extraction Logic:
```typescript
// System extracts from AI response:
const repliesMatch = text.match(/QUICK_REPLIES:\s*\[(.*?)\]/);
const servicesMatch = text.match(/SERVICES:\s*\[(.*?)\]/);

// City detection from conversation:
const conversationText = (history + userInput + aiResponse).toLowerCase();
if (conversationText.includes('mumbai')) cityFilter = 'mumbai';

// Auto-filter products:
if (cityFilter) {
  products = products.filter(p => p.brand.toLowerCase().includes(cityFilter));
}
```

---

## Comparison: Before vs After

### ❌ Old System (Force-Fitting):
```
User: "I want to book a hotel"
AI: "Here are all our properties!"
→ Shows carousel with 40+ services from all cities
→ Overwhelming, no guidance
→ No clear next steps
```

### ✅ New System (Elegant Guidance):
```
User: "I want to book a hotel"
AI: "I'd be delighted to assist. Which city interests you?"
QUICK_REPLIES: ["Mumbai", "Delhi", "Kochi", "Kolkata", "Bangalore"]
→ Clear, elegant buttons
→ No carousel yet (not needed)
→ Guides user progressively

User: *clicks "Mumbai"*
AI: "Taj Mahal Palace is iconic. What interests you?"
SERVICES: [Accommodation]
QUICK_REPLIES: ["Rooms", "Dining", "Spa"]
→ NOW shows carousel (makes sense with context)
→ Only Mumbai properties
→ Clear next steps
```

---

## Testing Scenarios

### Scenario 1: Accommodation Booking
```
User: "I need a room"
Expected: Text + city quick replies (NO carousel)

User: "Delhi"
Expected: Text + category quick replies + Delhi rooms carousel

User: "Show me the luxury room"
Expected: Opens ProductDetail modal for Luxury Room
```

### Scenario 2: Spa Booking
```
User: "Book a spa treatment"
Expected: Text asking property + property quick replies (NO carousel)

User: "Bangalore"
Expected: Text about Jiva Grande + Bangalore spa carousel + duration quick replies

User: "90 minute session"
Expected: Opens ProductDetail for 90min treatment
```

### Scenario 3: Dining Query
```
User: "Where can I eat?"
Expected: Text asking location + city quick replies (NO carousel)

User: "Mumbai"
Expected: Text about dining + Mumbai restaurants carousel + cuisine quick replies

User: "Tell me about Wasabi"
Expected: Opens ProductDetail for Wasabi by Morimoto
```

### Scenario 4: Information Request
```
User: "What amenities are included?"
Expected: Text answer with amenities list + quick replies like ["Reserve", "Ask More"] (NO carousel)
```

---

## Success Metrics

### The system is working correctly when:
✅ Users get clear guidance without overwhelming choices
✅ Carousel appears only when browsing/comparing is helpful
✅ City filter persists throughout conversation
✅ Quick replies always provide 2-5 logical next steps
✅ Response feels like talking to a knowledgeable concierge
✅ No irrelevant services shown (city filtering works)
✅ Users can navigate by clicking OR typing naturally

---

## Future Enhancements

### Coming Soon:
1. **Image Carousels** - Pure visual galleries for property showcases
2. **Hybrid Carousels** - Images with quick reply overlays
3. **Rich Cards** - Single-item detailed cards with CTAs
4. **Video Integration** - Property tours and experience previews
5. **Dynamic Pricing** - Real-time availability and rates
6. **Multi-lingual Support** - Hindi, regional languages
7. **Voice-First Experiences** - Audio-only navigation with TTS

---

**Last Updated:** January 2026  
**System Status:** ✅ Production Ready  
**Build Time:** 858ms  
**Total Services:** 40+ across 5 properties
