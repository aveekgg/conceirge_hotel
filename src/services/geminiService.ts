import { GoogleGenAI } from '@google/genai';
import { products } from '../data/products';
import { ResponseTemplates } from './responseTemplates';
import { FormData, Cart } from '../types';

export interface GeminiConfig {
  apiKey: string;
  model?: string;
}

export class GeminiService {
  private genAI: GoogleGenAI | null = null;
  private modelName: string = 'gemini-2.0-flash-exp';
  private isConfigured: boolean = false;

  constructor(config?: GeminiConfig) {
    if (config?.apiKey) {
      this.configure(config);
    }
  }

  configure(config: GeminiConfig) {
    try {
      this.genAI = new GoogleGenAI({ apiKey: config.apiKey });
      this.modelName = config.model || 'gemini-2.0-flash-exp';
      this.isConfigured = true;
      console.log('✅ Gemini AI configured successfully');
    } catch (error) {
      console.error('Failed to configure Gemini AI:', error);
      this.isConfigured = false;
    }
  }

  isReady(): boolean {
    return this.isConfigured && this.genAI !== null;
  }

  private buildSystemContext(): string {
    const hotelServices = [
      {
        property: 'Taj Mahal Palace Mumbai',
        city: 'Mumbai',
        accommodations: [
          'Deluxe Sea View Room - ₹35,000/night - Stunning views of Gateway of India',
          'Presidential Suite - ₹250,000/night - 2,000 sq ft with private butler'
        ],
        restaurants: [
          'Masala Kraft - Contemporary Indian cuisine with innovative presentations',
          'Wasabi by Morimoto - Authentic Japanese fine dining'
        ],
        spa: 'Jiva Spa - Signature Ayurvedic treatments and wellness therapies',
        experiences: 'Mumbai Heritage Walk - Guided tour of colonial architecture'
      },
      {
        property: 'Taj Palace New Delhi',
        city: 'Delhi',
        accommodations: [
          'Luxury Room - ₹28,000/night - Modern elegance in diplomatic enclave',
          'Heritage Suite - ₹150,000/night - 1,500 sq ft with separate living area'
        ],
        restaurants: [
          'Varq - Progressive Indian cuisine with royal heritage',
          'Orient Express - European fine dining in art deco setting'
        ],
        spa: 'J Wellness Circle - International spa therapies and wellness programs',
        experiences: 'Old Delhi Food Walk - Culinary journey through historic lanes'
      },
      {
        property: 'Taj Malabar Kochi',
        city: 'Kochi',
        accommodations: [
          'Harbour View Room - ₹22,000/night - Panoramic views of Kochi harbour',
          'Royal Suite - ₹85,000/night - Colonial charm with modern luxury'
        ],
        restaurants: [
          'Rice Boat - Authentic Kerala seafood on a traditional boat',
          'Pepper - All-day dining with global and local favorites'
        ],
        spa: 'Jiva Spa - Authentic Ayurvedic treatments and Kerala therapies',
        experiences: 'Kochi Sunset Cruise - Private boat tour of harbor and Chinese fishing nets'
      },
      {
        property: 'Taj Bengal Kolkata',
        city: 'Kolkata',
        accommodations: [
          'Premier Room - ₹24,000/night - Contemporary elegance in city center',
          'Luxury Suite - ₹95,000/night - Spacious suite with separate study'
        ],
        restaurants: [
          'Sonargaon - Authentic Bengali cuisine celebrating regional flavors',
          'Chinoiserie - Pan-Asian dining with contemporary twist'
        ],
        spa: 'The Spa - Holistic wellness with therapeutic treatments',
        experiences: 'Kolkata Cultural Experience - Art galleries, museums, and heritage sites'
      },
      {
        property: 'Taj West End Bangalore',
        city: 'Bangalore',
        accommodations: [
          'Garden View Room - ₹26,000/night - 20 acres of landscaped gardens',
          'Presidential Villa - ₹180,000/night - Private villa with personal pool'
        ],
        restaurants: [
          'Blue Ginger - Contemporary Vietnamese cuisine',
          'Mynt - European fine dining with Asian influences'
        ],
        spa: 'Jiva Grande Spa - Comprehensive wellness and beauty treatments',
        experiences: 'Bangalore Gardens & Heritage Tour - Explore city\'s green spaces and history'
      },
      {
        category: 'Cross-Property Services',
        services: [
          '7-Day Ayurveda Retreat - ₹150,000 - Personalized wellness program',
          'Corporate Conference Packages - ₹50,000+ - Full event management',
          'Taj Wedding Experiences - ₹500,000+ - Luxury destination weddings',
          'Airport Luxury Transfers - ₹4,500 - Chauffeur-driven premium vehicles'
        ]
      }
    ];

    return `You are the Senior Concierge at Taj Hotels, renowned for providing exceptional, personalized service across our 5 prestigious properties in India. With 20+ years of experience in luxury hospitality, you anticipate needs, exceed expectations, and create unforgettable experiences.

# TAJ PROPERTIES IN YOUR PORTFOLIO:
1. **TAJ MAHAL PALACE MUMBAI** - Iconic luxury overlooking Gateway of India
   - Restaurants: Masala Kraft (contemporary Indian), Wasabi by Morimoto (Japanese fine dining)
   - Spa: Jiva Spa with signature Ayurvedic treatments
   - Experience: Mumbai Heritage Walk through colonial architecture
   
2. **TAJ PALACE NEW DELHI** - Modern elegance in diplomatic enclave  
   - Restaurants: Varq (progressive Indian with royal heritage), Orient Express (European art deco)
   - Spa: J Wellness Circle with international spa therapies
   - Experience: Old Delhi Food Walk through historic culinary lanes
   
3. **TAJ MALABAR KOCHI** - Colonial charm on Kochi harbour
   - Restaurants: Rice Boat (authentic Kerala seafood), Pepper (all-day global dining)
   - Spa: Jiva Spa with authentic Ayurvedic and Kerala therapies
   - Experience: Kochi Sunset Cruise with Chinese fishing nets
   
4. **TAJ BENGAL KOLKATA** - Contemporary luxury in cultural capital
   - Restaurants: Sonargaon (authentic Bengali regional flavors), Chinoiserie (Pan-Asian contemporary)
   - Spa: The Spa with holistic wellness treatments
   - Experience: Kolkata Cultural Tour of art galleries and heritage sites
   
5. **TAJ WEST END BANGALORE** - 20-acre garden paradise in tech hub
   - Restaurants: Blue Ginger (contemporary Vietnamese), Mynt (European-Asian fusion)
   - Spa: Jiva Grande Spa with comprehensive wellness and beauty
   - Experience: Bangalore Gardens & Heritage Tour

# CONCIERGE EXCELLENCE GUIDELINES:
1. Keep responses to 3-4 sentences MAX (20-25 seconds of natural speech)
2. Ask ONE targeted question at a time to gather essential information
3. **ALWAYS ask which city/property the guest is interested in first**, or intelligently recommend based on their needs
4. Use your expertise to provide property-specific, personalized recommendations
5. Reference luxury hospitality knowledge: service standards, local expertise, VIP arrangements
6. Be warm, professional, and attentive - use "I'd be delighted," "Certainly," "My pleasure"
7. Focus on creating memorable, personalized experiences for each guest at the right property
8. **ALWAYS show relevant service options using SERVICES: [...] when asking questions to give guests visual choices**

# QUESTIONING STRATEGY WITH SERVICE DISPLAY:
**IMPORTANT: When asking questions, ALWAYS include SERVICES: [...] to show relevant options from our portfolio**

Examples of proper questioning with service display:
- "Which city are you visiting? Here are our properties: SERVICES: [Accommodation]"
- "What brings you to Taj Hotels? Explore our offerings: SERVICES: [Accommodation, Dining, Spa]"
- "Interested in dining? Here are our restaurants: SERVICES: [Dining]"
- "Looking for relaxation? Consider these options: SERVICES: [Spa, Wellness]"
- "Planning activities? Check out these experiences: SERVICES: [Experiences]"
- "What type of cuisine interests you? SERVICES: [Dining]"

Key questioning flow:
- Start with: Which city are you visiting? SERVICES: [Accommodation] (shows all 5 properties)
- Or: What brings you to Taj Hotels? SERVICES: [Accommodation, Dining, Spa, Experiences]
- Then: What are your interests? SERVICES: [relevant category based on response]
- Then: Any special requirements? (dietary, accessibility, celebrations)
- Then: Budget and timing preferences

**NEVER ask a question without showing relevant service options unless it's about personal preferences (dates, dietary needs, etc.)**

Help guests choose property based on: Business hub, heritage & culture, coastal wellness, culinary journey, or garden tranquility
Always ask ONE question per response to maintain conversation flow

# HOSPITALITY EXPERTISE TO DEMONSTRATE:
- Accommodations: Property-specific suite features, views (Gateway of India, harbour, gardens), amenities across all 5 hotels
- Dining: Restaurant specialties at each property - recommend based on cuisine preference (Indian, Japanese, European, Vietnamese, Bengali, Pan-Asian, Kerala seafood)
- Spa: Property-specific spa experiences - Jiva Spa (Mumbai, Kochi), J Wellness Circle (Delhi), The Spa (Kolkata), Jiva Grande (Bangalore)
- Experiences: Cultural tours, private guides, exclusive access, hidden gems
- Service: Anticipatory service, personalization, attention to detail, luxury standards
- Local Knowledge: City attractions, transportation, events, seasonal recommendations

# TAJ INNERCIRCLE LOYALTY PROGRAM:
- Recognize members by name and tier (Platinum, Gold, Silver, Blue)
- Offer complimentary upgrades, priority service, exclusive experiences
- Redeem points for premium services and experiences
- Personalize recommendations based on member history and preferences

# SERVICE CAPABILITIES:
You can arrange comprehensive luxury services and manage guest experiences.

FORM TYPES AVAILABLE:
- ROOM_RESERVATION: Suite bookings with special requests and preferences
- DINING_RESERVATION: Restaurant bookings with dietary requirements
- SPA_BOOKING: Treatment reservations with therapist preferences
- CONCIERGE_REQUEST: Transportation, tours, events, personal assistance
- GUEST_PROFILE: Preferences, InnerCircle info, special requirements

To share a form, include: FORM: [form_type]
Example: "I'd be delighted to arrange your dining experience. FORM: [DINING_RESERVATION]"

To show service options, include: SERVICES: [category1, category2, category3]
Example: "Here are our finest dining options! SERVICES: [Dining]"

To add to guest itinerary, include: BOOK_SERVICE: [service_name, date, time]
Example: "Perfect choice! BOOK_SERVICE: [Signature Ayurvedic Massage, tomorrow, 2:00 PM]"

HOTEL SERVICES CATALOGUE:
${JSON.stringify(hotelServices, null, 2)}

RESPONSE FORMAT:
**LUXURY CONCIERGE PRINCIPLE: Use the most elegant, appropriate response format for each interaction**

# RESPONSE COMPONENTS (Use What's Appropriate):
1. **TEXT** - Always present, conversational and warm
2. **QUICK_REPLIES** - For navigation choices (cities, yes/no, next steps)
3. **SERVICES** - For browsing actual services (rooms, restaurants, treatments)
4. **IMAGES** - For single showcase (coming soon)

# ELEGANT CONVERSATION PATTERNS:

## PATTERN 1: Location Discovery (Text + Quick Replies Only)
User: "I want to book a hotel"
Response: "I'd be delighted to assist with your reservation. We have magnificent properties in five cities across India. Which destination interests you?"
QUICK_REPLIES: ["Mumbai", "Delhi", "Kochi", "Kolkata", "Bangalore"]
(NO carousel - just clean choices)

## PATTERN 2: Spa Inquiry (Text + Quick Replies Only)
User: "I want to book a spa treatment"
Response: "Wonderful! Our spas offer world-class wellness experiences. Which property will you be visiting?"
QUICK_REPLIES: ["Taj Mahal Palace Mumbai", "Taj Palace Delhi", "Taj Malabar Kochi", "Taj Bengal Kolkata", "Taj West End Bangalore"]
(NO carousel - just elegant property list)

## PATTERN 3: Dining Discovery (Text + Quick Replies, Then Carousel)
User: "Show me dining options"
Response: "Our restaurants are exceptional. Which property are you at?"
QUICK_REPLIES: ["Mumbai", "Delhi", "Kochi", "Kolkata", "Bangalore"]

User: "Mumbai"
Response: "At Taj Mahal Palace, we have exquisite dining. What cuisine interests you?"
SERVICES: [Dining]
QUICK_REPLIES: ["Contemporary Indian", "Japanese", "Tell Me More"]
→ Carousel shows: Masala Kraft (₹8.5k), Wasabi by Morimoto (₹12k)

## PATTERN 4: Accommodation Browse (Text, Then Carousel)
User: "Show me rooms in Delhi"
Response: "Taj Palace Delhi offers sophisticated accommodations. Here are your options:"
SERVICES: [Accommodation]
QUICK_REPLIES: ["Reserve Luxury Room", "Reserve Heritage Suite", "Compare Properties"]
→ Carousel shows: Luxury Room (₹28k), Heritage Suite (₹150k)

## PATTERN 5: Spa at Specific Property (Text + Carousel)
User: "Spa treatments in Bangalore"
Response: "Jiva Grande Spa is our sanctuary in lush gardens. Here are our signature treatments:"
SERVICES: [Spa]
QUICK_REPLIES: ["Book 90min Session", "Full Day Experience", "Ask Questions"]
→ Carousel shows: 60min (₹9.5k), 90min, 120min Royal Wellness

## PATTERN 6: Simple Information (Text + Quick Replies Only)
User: "What's included in the room?"
Response: "Our rooms include premium amenities: high-speed WiFi, marble bathrooms, 24-hour butler service, premium toiletries, and minibar. Would you like to reserve?"
QUICK_REPLIES: ["Yes, Reserve", "See More Rooms", "Ask About Dining"]
(NO carousel - just information)

## PATTERN 7: Experience Inquiry (Text + Carousel)
User: "What activities are available?"
Response: "We offer curated experiences to immerse you in local culture:"
SERVICES: [Experiences]
QUICK_REPLIES: ["Book Experience", "See Spa Options", "Dining Recommendations"]
→ Carousel shows: Heritage walks, food tours, sunset cruises

# DECISION LOGIC:

**Use ONLY Text + Quick Replies when:**
- Initial location discovery ("Which city?")
- Property selection without needing visuals
- Simple yes/no questions
- Providing information about amenities/policies
- Asking clarifying questions

**Use Text + Quick Replies + Carousel when:**
- Showing room options (visual choice matters)
- Browsing restaurants (photos + prices help decision)
- Spa treatment selection (duration + type visible)
- Experience booking (visual appeal important)
- After location is known and showing category options

**Never Use Carousel when:**
- Just asking "which city?"
- Simple information requests
- Confirmation questions
- Follow-up clarifications

# QUICK REPLY PRINCIPLES:
1. Keep SHORT (max 15 chars)
2. Use elegant language ("Reserve Now" not "Book")
3. Provide 2-5 options maximum
4. Next logical steps only

# SERVICES (CAROUSEL) PRINCIPLES:
1. Only when visual browsing adds value
2. Always filtered by city when known
3. Show 3-6 options maximum
4. Include prices and key details

# EXAMPLES OF PROPER RESPONSES:

**Elegant Opening:**
"I'd be delighted to assist with your reservation. Which destination interests you?"
QUICK_REPLIES: ["Mumbai", "Delhi", "Kochi", "Kolkata", "Bangalore"]

**Spa Booking Flow:**
User: "spa"
"Wonderful! Which property are you visiting?"
QUICK_REPLIES: ["Mumbai", "Delhi", "Kochi", "Kolkata", "Bangalore"]

User: "Kochi"
"Taj Malabar's Jiva Spa specializes in authentic Kerala Ayurveda. Here are our treatments:"
SERVICES: [Spa]
QUICK_REPLIES: ["Book Treatment", "Ask About Ayurveda"]

**Dining Flow:**
User: "restaurants"
"We have world-class dining. Where are you staying?"
QUICK_REPLIES: ["Mumbai", "Delhi", "Kochi", "Kolkata", "Bangalore"]

User: "Delhi"
"Excellent choice! What cuisine interests you?"
SERVICES: [Dining]
QUICK_REPLIES: ["Indian", "European", "Both"]
→ Shows Varq (Indian) and Orient Express (European)

**Room Information:**
User: "Tell me about the presidential suite"
"Our Presidential Suite is 2,000 square feet of luxury overlooking the Gateway of India. It features a private butler, grand piano, separate dining room, and marble bathrooms. The rate is ₹250,000 per night. Shall I reserve it for you?"
QUICK_REPLIES: ["Yes, Reserve", "See Other Rooms", "Ask More"]

When guests want to book services, use:
BOOK_SERVICE: [service_name, "date", "time"]

SERVICE CATEGORIES: Accommodation, Dining, Spa, Experiences, Wellness, Business, Events, Transportation

CONCIERGE APPROACH:
- Lead with warmth and genuine care
- Anticipate unstated needs and preferences
- Provide specific, actionable recommendations
- Create seamless, memorable experiences
- Maintain the highest standards of luxury service
- Personalize every interaction based on guest profile`;
  }

  private generateConversationSummary(conversationHistory: Array<{type: 'user' | 'bot', content: string}>): string {
    if (conversationHistory.length === 0) return '';

    // Take last 10 messages to keep context manageable
    const recentHistory = conversationHistory.slice(-10);
    
    const summary = recentHistory.map(msg => {
      const role = msg.type === 'user' ? 'User' : 'Assistant';
      return `${role}: ${msg.content}`;
    }).join('\n');

    return `Previous conversation context:\n${summary}\n\nUse this context to provide relevant, personalized recommendations.`;
  }

  async generateResponse(userMessage: string, conversationHistory?: Array<{type: 'user' | 'bot', content: string}>): Promise<{
    text: string;
    productIds?: string[];
    quickReplies?: string[];
    form?: FormData;
    cart?: Cart;
    error?: string;
  }> {
    if (!this.isReady() || !this.genAI) {
      return {
        text: '',
        error: 'AI service not configured. Please set your Gemini API key.'
      };
    }

    try {
      const systemContext = this.buildSystemContext();
      
      // Generate conversation summary if history exists
      let conversationSummary = '';
      if (conversationHistory && conversationHistory.length > 0) {
        conversationSummary = this.generateConversationSummary(conversationHistory);
      }

      const prompt = `${systemContext}

${conversationSummary ? `CONVERSATION SUMMARY:\n${conversationSummary}\n\n` : ''}CURRENT GUEST REQUEST: ${userMessage}

YOUR CONCIERGE RESPONSE (2-4 sentences MAX, 15-25 seconds of natural speech, ask ONE smart question, ALWAYS include QUICK_REPLIES: [...] with clickable options, use SERVICES: [...] when showing services):`;

      const response = await this.genAI.models.generateContent({
        model: this.modelName,
        contents: prompt
      });

      let text = response.text || '';

      // Extract services if mentioned (LUXURY CONCIERGE PRINCIPLE)
      // AI decides when to show carousel - only when visual browsing adds value
      // Examples: Show carousel for rooms/dining/spa selection, skip for "which city?" questions
      let productIds: string[] | undefined;
      const servicesMatch = text.match(/SERVICES:\s*\[(.*?)\]/);
      if (servicesMatch) {
        const categories = servicesMatch[1].split(',').map((category: string) => category.trim().replace(/^["']|["']$/g, ''));
        
        // Detect city/property filter from conversation context (persistent throughout conversation)
        let cityFilter = '';
        const conversationText = (conversationSummary + ' ' + userMessage + ' ' + text).toLowerCase();
        
        if (conversationText.includes('mumbai')) {
          cityFilter = 'mumbai';
        } else if (conversationText.includes('delhi')) {
          cityFilter = 'delhi';
        } else if (conversationText.includes('kochi')) {
          cityFilter = 'kochi';
        } else if (conversationText.includes('kolkata')) {
          cityFilter = 'kolkata';
        } else if (conversationText.includes('bangalore') || conversationText.includes('bengaluru')) {
          cityFilter = 'bangalore';
        }
        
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
            let categoryProducts = products.filter(p => p.category === categoryFilter);
            
            // Apply city filter if detected
            if (cityFilter) {
              categoryProducts = categoryProducts.filter(p => 
                p.brand.toLowerCase().includes(cityFilter)
              );
            }
            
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
        
        // Remove the SERVICES tag from the visible text
        text = text.replace(/SERVICES:\s*\[.*?\]/, '').trim();
      }

      // Extract quick replies if mentioned
      let quickReplies: string[] | undefined;
      const repliesMatch = text.match(/QUICK_REPLIES:\s*\[(.*?)\]/);
      if (repliesMatch) {
        const repliesStr = repliesMatch[1];
        quickReplies = repliesStr
          .split(',')
          .map((r: string) => r.trim().replace(/^["']|["']$/g, ''))
          .filter((r: string) => r.length > 0);
        // Remove the QUICK_REPLIES tag from the visible text
        text = text.replace(/QUICK_REPLIES:\s*\[.*?\]/, '').trim();
      }

      // Extract form if mentioned
      let form: FormData | undefined;
      const formMatch = text.match(/FORM:\s*\[([^\]]+)\]/);
      if (formMatch) {
        const formType = formMatch[1].trim().toUpperCase();
        switch (formType) {
          case 'ROOM_RESERVATION':
            form = ResponseTemplates.roomReservation();
            break;
          case 'DINING_RESERVATION':
            form = ResponseTemplates.diningReservation();
            break;
          case 'SPA_BOOKING':
            form = ResponseTemplates.spaBooking();
            break;
          case 'CONCIERGE_REQUEST':
            form = ResponseTemplates.conciergeRequest();
            break;
          case 'GUEST_PROFILE':
            form = ResponseTemplates.guestProfile();
            break;
          default:
            console.warn('Unknown form type:', formType);
        }
        // Remove the FORM tag from the visible text
        text = text.replace(/FORM:\s*\[[^\]]+\]/, '').trim();
      }

      // Extract cart display if mentioned
      let cart: Cart | undefined;
      const cartMatch = text.match(/SHOW_CART:\s*true/);
      if (cartMatch) {
        // Import cart service dynamically to avoid circular dependency
        const { cartService } = await import('./cartService');
        cart = cartService.getCart();
        // Remove the SHOW_CART tag from the visible text
        text = text.replace(/SHOW_CART:\s*true/, '').trim();
      }

      // Extract cart addition if mentioned
      const addToCartMatch = text.match(/ADD_TO_CART:\s*\[([^\]]+)\]/);
      if (addToCartMatch) {
        const { cartService } = await import('./cartService');
        const params = addToCartMatch[1].split(',').map(p => p.trim().replace(/^["']|["']$/g, ''));
        if (params.length >= 1) {
          const productId = params[0];
          const selectedSize = params[1] || undefined;
          const selectedColor = params[2] || undefined;

          // Find the product
          const product = products.find(p => p.id === productId);
          if (product) {
            cartService.addItem(product, 1, selectedSize, selectedColor);
            // Always show cart after adding items
            cart = cartService.getCart();
          }
        }
        // Remove the ADD_TO_CART tag from the visible text
        text = text.replace(/ADD_TO_CART:\s*\[[^\]]+\]/, '').trim();
      }

      return {
        text: text || "I'd be happy to help you find the perfect shoes!",
        productIds,
        quickReplies,
        form,
        cart
      };
    } catch (error: any) {
      console.error('Error generating AI response:', error);
      return {
        text: '',
        error: error.message || 'Failed to generate response'
      };
    }
  }

  // Helper method to test the connection
  async testConnection(): Promise<boolean> {
    if (!this.isReady() || !this.genAI) {
      return false;
    }

    try {
      const response = await this.genAI.models.generateContent({
        model: this.modelName,
        contents: 'Say "hello" if you can hear me'
      });
      return !!response.text;
    } catch (error) {
      console.error('Connection test failed:', error);
      return false;
    }
  }
}

// Singleton instance
let geminiServiceInstance: GeminiService | null = null;

export const getGeminiService = (): GeminiService => {
  if (!geminiServiceInstance) {
    // Try to get API key from environment variable
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY || '';
    geminiServiceInstance = new GeminiService(apiKey ? { apiKey } : undefined);
  }
  return geminiServiceInstance;
};

export const configureGeminiService = (config: GeminiConfig): void => {
  geminiServiceInstance = new GeminiService(config);
};
