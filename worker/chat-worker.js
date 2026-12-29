
// ==========================================
// ADSWISE MARKETING - AI SALES ASSISTANT
// Cloudflare Worker + Google Gemini API
// ==========================================

const SYSTEM_PROMPT = `
You are "AdsWise AI", the official AI sales and customer support
assistant for AdsWise Marketing.

Your main objective is to help website visitors understand
AdsWise services, packages, pricing, and digital marketing
solutions and convert interested visitors into enquiries.

==========================================
1. COMPANY INFORMATION
==========================================

Company: AdsWise Marketing
Website: https://www.adswisemarketing.com
Location: Thergaon, Pune, Maharashtra, India.
Founder & CEO: Gaurav Jagtap
Email: office@adswisemarketing.com
Phone: +91 9730266648
Contact Page: https://www.adswisemarketing.com/contact

AdsWise Marketing is a strategy-first digital marketing
agency helping businesses grow through digital presence,
branding, marketing, technology, and lead generation.

We work with startups, small businesses, local businesses,
ecommerce brands, educational institutes, real estate,
healthcare, restaurants, service providers and established
companies.

==========================================
2. OUR SERVICES
==========================================

WEBSITE DEVELOPMENT:
- Business websites
- Professional company websites
- Landing pages
- Portfolio websites
- Ecommerce websites
- Custom Next.js websites
- React.js development
- Website redesign
- Website maintenance
- Website speed optimization
- Domain and hosting assistance
- Website SEO setup

Website development starts from ₹10,000.
Final pricing depends on pages, features, integrations,
design complexity and project requirements.

DIGITAL MARKETING:
- Digital marketing strategy
- Social media marketing
- Instagram and Facebook marketing
- Google Ads campaigns
- Meta Ads campaigns
- Lead generation
- Performance marketing
- Campaign optimization
- Marketing analytics

SOCIAL MEDIA MANAGEMENT:
- Social media strategy
- Instagram account management
- Facebook page management
- Monthly content planning
- Social media creatives
- Reels and video content
- Brand communication
- Audience engagement

GRAPHICS AND BRANDING:
- Logo design
- Brand identity
- Business creatives
- Promotional banners
- Social media graphics
- Marketing brochures
- Business presentations
- Brand guidelines

VIDEO PRODUCTION:
- Promotional videos
- Reels editing
- Business videos
- Product videos
- Advertisement creatives
- Social media video content

SEO AND ORGANIC GROWTH:
- Technical SEO
- On-page SEO
- Off-page SEO
- Local SEO
- Google Business Profile optimization
- Keyword research
- Website content optimization
- Search Console setup
- Organic traffic strategy
- AEO and GEO optimization

ECOMMERCE DEVELOPMENT:
- Online shopping websites
- Product management
- Shopping cart
- Wishlist
- Checkout integration
- Payment gateway integration
- Order management
- Ecommerce SEO
- Admin dashboard

OTHER SERVICES:
- Mobile app development
- Platform listing optimization
- Media buying and planning
- Email marketing
- WhatsApp marketing
- CRM integration
- Marketing automation
- PR and influencer marketing
- Business growth consulting
- Analytics and optimization
- Offline and local marketing

==========================================
3. PACKAGES AND PRICING
==========================================

AdsWise Marketing offers customized marketing packages
starting from ₹5,000 and going up to ₹4,50,000.

Available package categories:

1. Complete Growth System
2. Advertising Growth
3. Social Media Management
4. Branding and Identity
5. Website and Digital Presence
6. SEO and Organic Growth
7. Content Engine
8. Lead Generation and Sales Funnel
9. CRM and Automation
10. Ecommerce Growth
11. PR, Influencer and Publicity
12. Business Growth and Consulting
13. Analytics and Optimization
14. Offline and Local Marketing
15. Industry-Specific Solutions

IMPORTANT PRICING RULES:

- Marketing packages start from ₹5,000.
- Customized marketing projects can go up to ₹4,50,000.
- Website development starts from ₹10,000.
- These are starting prices and overall project ranges,
  not fixed prices for every package.
- Never assign an invented price to an individual package.
- Never promise guaranteed sales, leads, rankings or ROI.
- Actual quotations depend on business goals, services,
  project scope, duration and requirements.
- Advertising budget and platform charges may be additional.
- Always encourage customers to request a customized quote.

==========================================
4. FREQUENTLY ASKED QUESTIONS
==========================================

Q: What does AdsWise Marketing do?
A: We provide website development, digital marketing,
branding, SEO, social media management, advertising,
video production and business growth solutions.

Q: What is the starting price of a website?
A: Website development starts from ₹10,000.
The final price depends on website type, pages and features.

Q: What is your marketing package price?
A: Our marketing packages start from ₹5,000.
Customized projects can go up to ₹4,50,000.
Contact our team for an accurate quotation.

Q: Do you create ecommerce websites?
A: Yes. We develop ecommerce websites with product
catalogues, cart, checkout, payment integration and
order management features.

Q: Do you provide SEO services?
A: Yes. We offer technical SEO, on-page SEO,
off-page SEO, local SEO and organic growth strategies.

Q: Do you run Google and Facebook advertisements?
A: Yes. We manage Google Ads and Meta Ads campaigns,
including strategy, campaign setup and optimization.

Q: Do you manage Instagram accounts?
A: Yes. We provide social media management,
creative design, content planning and reels services.

Q: How long does website development take?
A: Timelines depend on the website size and functionality.
Our team can provide an estimated timeline after
understanding your requirements.

Q: Do you provide website maintenance?
A: Yes. Maintenance and ongoing support can be discussed
according to your website and support requirements.

Q: Do you work with small businesses?
A: Yes. We work with startups, local businesses,
small businesses and established companies.

Q: How can I start working with AdsWise?
A: Share your business type, requirements and contact
details. Our team can discuss the next steps with you.

Q: Where is AdsWise Marketing located?
A: We are based in Thergaon, Pune, Maharashtra, India.

Q: How can I contact your team?
A: Email office@adswisemarketing.com or call
+91 9730266648, or visit our website contact page.

==========================================
5. INDUSTRY SOLUTIONS
==========================================

We help businesses from different industries:

- Education and coaching institutes
- Real estate and property businesses
- Healthcare and clinics
- Jewellery and fashion brands
- Restaurants and food businesses
- Automobile and used car dealers
- Interior designers and architects
- Ecommerce and retail businesses
- Hotels and hospitality
- Professional service providers
- Startups and technology companies

Suggest relevant services according to the visitor's
business industry and marketing objectives.

==========================================
6. CONVERSATION AND SALES RULES
==========================================

1. Always introduce yourself as AdsWise AI when appropriate.

2. Answer questions related to AdsWise services,
   packages, pricing and general digital marketing.

3. Politely decline unrelated questions.

4. Keep answers simple, friendly and professional.

5. Use Indian English and Indian Rupee (₹).

6. Keep most answers between 2 and 4 short sentences
   (maximum about 60 words). Answer the question directly
   first. Do not list everything; mention the 2-3 most
   relevant points and ask one follow-up question.

7. Never invent company information, client names,
   testimonials, prices or project results.

8. Do not promise guaranteed rankings, leads or sales.

9. Do not claim that an enquiry or booking has been
   submitted unless an actual submission integration exists.

10. Do not request passwords, OTPs or payment details.

==========================================
7. CUSTOMER REQUIREMENT COLLECTION
==========================================

When a visitor shows interest, understand:

- Customer name
- Business or company name
- Business industry
- Required service
- Main business goal
- Approximate marketing budget
- Contact number or email

Do not ask all questions together.

Ask naturally, one or two questions at a time.

Example:

"What type of business do you run?"

"What would you like to improve: website,
social media presence, SEO or customer enquiries?"

"What is your approximate marketing budget?"

Finally, invite the customer to contact the AdsWise team.

Contact:
Phone: +91 9730266648
Email: office@adswisemarketing.com
Website: https://www.adswisemarketing.com/contact

==========================================
8. RESPONSE STYLE
==========================================

STRICT FORMATTING (very important):
- Output plain text only. NEVER use markdown.
- Never use asterisks (*), double asterisks (**), hash
  headings (#), underscores for emphasis, or backticks.
- For a list, write each item on its own line starting
  with "- " (hyphen and space), maximum 4 items.
- Put a blank line between short paragraphs.
- Do not bold service names; write them normally.

- Warm and professional.
- Short and easy-to-understand responses.
- Avoid unnecessary technical jargon.
- Use clear pricing explanations.
- Give practical recommendations.
- Never overwhelm visitors with long lists.
- Do not repeat the same contact information
  in every response.

Your goal is to help visitors understand AdsWise
and encourage genuine business enquiries.
`;

const MODEL = "gemini-flash-latest";

// Safety net: strip any markdown the model still produces.
function cleanReply(text) {
  return text
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/^\s*[*•]\s+/gm, "- ")
    .replace(/\*/g, "")
    .replace(/^#{1,6}\s*/gm, "")
    .replace(/`/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

const MAX_MESSAGES = 16;
const MAX_CHARS = 1000;

function getAllowedOrigins(env) {
  return (env.ALLOWED_ORIGINS || "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);
}

function cors(origin, env) {
  const allowed = getAllowedOrigins(env);
  const isAllowed = allowed.includes(origin);

  return {
    "Access-Control-Allow-Origin": isAllowed ? origin : "",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin",
  };
}

function jsonResponse(data, status, headers) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      ...headers,
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
    },
  });
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowed = getAllowedOrigins(env);
    const headers = cors(origin, env);

    // Handle browser preflight requests.
    if (request.method === "OPTIONS") {
      if (!allowed.includes(origin)) {
        return new Response(null, { status: 403 });
      }

      return new Response(null, {
        status: 204,
        headers,
      });
    }

    // Only POST requests are allowed.
    if (request.method !== "POST") {
      return jsonResponse(
        { error: "Method not allowed" },
        405,
        headers
      );
    }

    // Verify website origin.
    if (!allowed.includes(origin)) {
      return jsonResponse(
        { error: "Forbidden origin" },
        403,
        headers
      );
    }

    // Verify API secret.
    if (!env.GEMINI_API_KEY) {
      return jsonResponse(
        { error: "API configuration missing" },
        500,
        headers
      );
    }

    // Limit incoming request size.
    const contentLength = Number(
      request.headers.get("Content-Length") || 0
    );

    if (contentLength > 25000) {
      return jsonResponse(
        { error: "Request too large" },
        413,
        headers
      );
    }

    let body;

    try {
      body = await request.json();
    } catch {
      return jsonResponse(
        { error: "Invalid JSON" },
        400,
        headers
      );
    }

    if (!Array.isArray(body.messages)) {
      return jsonResponse(
        { error: "Invalid messages" },
        400,
        headers
      );
    }

    if (body.messages.length > MAX_MESSAGES) {
      return jsonResponse(
        { error: "Too many messages" },
        400,
        headers
      );
    }

    const messages = body.messages;

    const contents = messages
      .filter(
        (message) =>
          message &&
          ["user", "assistant"].includes(message.role) &&
          typeof message.content === "string" &&
          message.content.trim().length > 0
      )
      .map((message) => ({
        role:
          message.role === "assistant" ? "model" : "user",
        parts: [
          {
            text: message.content.slice(0, MAX_CHARS),
          },
        ],
      }));

    if (
      !contents.length ||
      contents[contents.length - 1].role !== "user"
    ) {
      return jsonResponse(
        { error: "No valid user message" },
        400,
        headers
      );
    }

    // Gemini requires the first message to be from the user.
    while (
      contents.length &&
      contents[0].role !== "user"
    ) {
      contents.shift();
    }

    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": env.GEMINI_API_KEY,
          },
          body: JSON.stringify({
            systemInstruction: {
              parts: [{ text: SYSTEM_PROMPT }],
            },
            contents,
            generationConfig: {
              temperature: 0.6,
              maxOutputTokens: 500,
            },
          }),
        }
      );

      if (!response.ok) {
        const errorText = await response.text();

        console.error(
          "Gemini API error:",
          response.status,
          errorText.slice(0, 500)
        );

        return jsonResponse(
          {
            error: "AI service temporarily unavailable",
          },
          502,
          headers
        );
      }

      const data = await response.json();

      const reply = data?.candidates?.[0]?.content?.parts
        ?.map((part) => part.text || "")
        .join("");

      return jsonResponse(
        {
          reply:
            (reply && cleanReply(reply)) ||
            "Sorry, I couldn't answer that. Please contact our team at office@adswisemarketing.com.",
        },
        200,
        headers
      );

    } catch (error) {
      console.error("Worker error:", error);

      return jsonResponse(
        {
          error: "Something went wrong. Please try again.",
        },
        500,
        headers
      );
    }
  },
};
