package com.finmitra.service.impl;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.finmitra.dto.AIInsightResponse;
import com.finmitra.dto.ChatRequest;
import com.finmitra.dto.ChatResponse;
import com.finmitra.dto.ReceiptParseRequest;
import com.finmitra.dto.ReceiptParseResponse;
import com.finmitra.entity.Budget;
import com.finmitra.entity.Transaction;
import com.finmitra.entity.User;
import com.finmitra.exception.APIException;
import com.finmitra.repository.BudgetRepository;
import com.finmitra.repository.TransactionRepository;
import com.finmitra.repository.UserRepository;
import com.finmitra.service.AIService;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.*;

@Service
public class AIServiceImpl implements AIService {

    private final UserRepository userRepository;
    private final TransactionRepository transactionRepository;
    private final BudgetRepository budgetRepository;
    private final RestTemplate restTemplate;
    private final ObjectMapper objectMapper;

    @Value("${gemini.api.key:}")
    private String geminiApiKey;

    @Value("${gemini.api.url:https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent}")
    private String geminiApiUrl;

    public AIServiceImpl(UserRepository userRepository,
                         TransactionRepository transactionRepository,
                         BudgetRepository budgetRepository) {
        this.userRepository = userRepository;
        this.transactionRepository = transactionRepository;
        this.budgetRepository = budgetRepository;
        this.restTemplate = new RestTemplate();
        this.objectMapper = new ObjectMapper();
    }

    @Override
    public AIInsightResponse generateInsights(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new APIException(HttpStatus.NOT_FOUND, "User not found"));

        List<Transaction> transactions = transactionRepository.findByUserIdOrderByDateDescIdDesc(user.getId());
        List<Budget> budgets = budgetRepository.findByUserId(user.getId());

        BigDecimal totalIncome = BigDecimal.ZERO;
        BigDecimal totalExpense = BigDecimal.ZERO;
        Map<String, BigDecimal> categoryTotals = new HashMap<>();

        for (Transaction t : transactions) {
            BigDecimal amt = t.getAmount() != null ? t.getAmount() : BigDecimal.ZERO;
            String type = t.getType() != null ? t.getType().toUpperCase() : "EXPENSE";
            String cat = t.getCategory() != null ? t.getCategory() : "Other";

            if ("INCOME".equals(type)) {
                totalIncome = totalIncome.add(amt);
            } else {
                totalExpense = totalExpense.add(amt);
                categoryTotals.put(cat, categoryTotals.getOrDefault(cat, BigDecimal.ZERO).add(amt));
            }
        }

        BigDecimal savings = totalIncome.subtract(totalExpense);

        String topCatName = "None";
        BigDecimal topCatAmount = BigDecimal.ZERO;
        for (Map.Entry<String, BigDecimal> entry : categoryTotals.entrySet()) {
            if (entry.getValue().compareTo(topCatAmount) > 0) {
                topCatAmount = entry.getValue();
                topCatName = entry.getKey();
            }
        }

        // Rule-Based Defaults
        String summary = String.format("Hi %s! You earned ₹%,.2f and spent ₹%,.2f this period, leaving ₹%,.2f in net savings. Your highest spend category was %s at ₹%,.2f.",
                user.getName(), totalIncome, totalExpense, savings, topCatName, topCatAmount);

        List<String> suggestions = new ArrayList<>();
        if (!topCatName.equals("None") && topCatAmount.compareTo(BigDecimal.ZERO) > 0) {
            BigDecimal cut15 = topCatAmount.multiply(new BigDecimal("0.15")).setScale(2, RoundingMode.HALF_UP);
            suggestions.add(String.format("%s is your highest spend category (₹%,.2f) — even a 15%% cut here would save you ₹%,.2f each month.",
                    topCatName, topCatAmount, cut15));
        }

        for (Budget b : budgets) {
            BigDecimal spent = categoryTotals.getOrDefault(b.getCategory(), BigDecimal.ZERO);
            if (spent.compareTo(b.getLimitAmount()) > 0) {
                BigDecimal over = spent.subtract(b.getLimitAmount());
                suggestions.add(String.format("Warning: Your '%s' expenses (₹%,.2f) have exceeded your monthly budget limit of ₹%,.2f by ₹%,.2f.",
                        b.getCategory(), spent, b.getLimitAmount(), over));
            }
        }

        if (suggestions.isEmpty()) {
            suggestions.add("Try setting a fixed weekly spending cap for non-essential purchases like dining out and online shopping.");
        }

        String growth;
        if (savings.compareTo(BigDecimal.ZERO) > 0) {
            BigDecimal sip = savings.multiply(new BigDecimal("0.30")).setScale(2, RoundingMode.HALF_UP);
            growth = String.format("With ₹%,.2f in net savings, allocating 30%% (₹%,.2f/month) into a Recurring Deposit (RD) or Index Fund SIP can build long-term wealth safely.", savings, sip);
        } else {
            growth = "Focus on bringing expenses below total income. Once consistent savings are built, explore SIPs or liquid mutual funds as a starting point.";
        }

        // Attempt Gemini API call for enhanced insight summary
        try {
            String prompt = String.format("You are FinMitra AI, an intelligent personal finance assistant. User Name: %s. Total Income: ₹%.2f, Total Expenses: ₹%.2f, Net Savings: ₹%.2f, Top Category: %s (₹%.2f). Write a warm 2-sentence financial summary addressing %s.",
                    user.getName(), totalIncome, totalExpense, savings, topCatName, topCatAmount, user.getName());
            String geminiSummary = callGeminiApi(prompt);
            if (geminiSummary != null && !geminiSummary.trim().isEmpty()) {
                summary = geminiSummary.trim();
            }
        } catch (Exception e) {
            System.err.println("Gemini API fallback for insights: " + e.getMessage());
        }

        return new AIInsightResponse(summary, suggestions, growth, totalIncome, totalExpense, savings, topCatName);
    }

    @Override
    public ChatResponse chatWithAI(String userEmail, ChatRequest request) {
        User user = (userEmail != null && !userEmail.trim().isEmpty())
                ? userRepository.findByEmail(userEmail).orElse(null)
                : null;

        String userName = user != null ? user.getName() : "Friend";

        List<Transaction> transactions = user != null
                ? transactionRepository.findByUserIdOrderByDateDescIdDesc(user.getId())
                : Collections.emptyList();
        List<Budget> budgets = user != null
                ? budgetRepository.findByUserId(user.getId())
                : Collections.emptyList();

        BigDecimal totalIncome = BigDecimal.ZERO;
        BigDecimal totalExpense = BigDecimal.ZERO;
        Map<String, BigDecimal> categoryTotals = new HashMap<>();

        for (Transaction t : transactions) {
            BigDecimal amt = t.getAmount() != null ? t.getAmount() : BigDecimal.ZERO;
            String type = t.getType() != null ? t.getType().toUpperCase() : "EXPENSE";
            String cat = t.getCategory() != null ? t.getCategory() : "Other";

            if ("INCOME".equals(type)) {
                totalIncome = totalIncome.add(amt);
            } else {
                totalExpense = totalExpense.add(amt);
                categoryTotals.put(cat, categoryTotals.getOrDefault(cat, BigDecimal.ZERO).add(amt));
            }
        }

        BigDecimal savings = totalIncome.subtract(totalExpense);

        String topCatName = "None";
        BigDecimal topCatAmount = BigDecimal.ZERO;
        for (Map.Entry<String, BigDecimal> entry : categoryTotals.entrySet()) {
            if (entry.getValue().compareTo(topCatAmount) > 0) {
                topCatAmount = entry.getValue();
                topCatName = entry.getKey();
            }
        }

        // Build Data Context for Gemini API
        StringBuilder contextBuilder = new StringBuilder();
        contextBuilder.append(String.format("USER PROFILE: %s (Email: %s)\n", userName, user != null ? user.getEmail() : "N/A"));
        contextBuilder.append(String.format("FINANCIAL STATUS: Total Income = ₹%.2f, Total Expenses = ₹%.2f, Monthly Net Savings = ₹%.2f\n\n",
                totalIncome, totalExpense, savings));

        contextBuilder.append("EXPENSES BY CATEGORY:\n");
        if (categoryTotals.isEmpty()) {
            contextBuilder.append("No expenses recorded.\n");
        } else {
            categoryTotals.forEach((cat, val) -> contextBuilder.append(String.format("- %s: ₹%.2f\n", cat, val)));
        }

        contextBuilder.append("\nMONTHLY BUDGET LIMITS:\n");
        if (budgets.isEmpty()) {
            contextBuilder.append("No monthly budget limits set.\n");
        } else {
            budgets.forEach(b -> contextBuilder.append(String.format("- %s: Limit ₹%.2f\n", b.getCategory(), b.getLimitAmount())));
        }

        String userQuery = request.getMessage().trim();

        String systemPrompt = String.format(
                "You are FinMitra AI, a modern, highly intelligent, and natural personal finance adviser for %s.\n\n" +
                "CRITICAL CONVERSATIONAL GUIDELINES:\n" +
                "1. TONE: Speak naturally, warmly, and like a seasoned human advisor. NEVER start every response with 'Hello %s' or repeat the user's name mechanically in every message.\n" +
                "2. DIRECT ANSWERS: Answer the user's specific question directly, contextually, and thoughtfully. Do NOT use repetitive boilerplate formulas.\n" +
                "3. FINANCIAL METRICS: Do NOT robotically cite 'your monthly net savings of ₹%.2f' or other financial metrics in every reply unless specifically doing calculations or assessing affordability for the question asked.\n" +
                "4. ASSET & INVESTMENT QUESTIONS (Gold, Stocks, Mutual Funds, Real Estate, etc.):\n" +
                "   - If asked about buying gold (e.g., purchasing 1 gram of gold monthly): Provide clear, actionable advice. Highlight smart avenues such as Sovereign Gold Bonds (SGBs) for 2.5%% annual interest + tax-free maturity, Digital Gold, or Gold ETFs (pure 24K, high liquidity, zero jewelry making charges) vs physical gold. Explain the standard portfolio rule of thumb (keeping gold allocation around 5-10%% for inflation hedging and diversification). Address cost, rupee cost averaging, and liquidity.\n" +
                "   - If asked about stocks, SIPs, or mutual funds: Recommend broad market index funds (Nifty 50, Flexi-Cap) and discipline.\n" +
                "5. BIG PURCHASES & LOANS (Car, House, Gadgets, EMIs):\n" +
                "   - Give realistic guidance on down payments, safe EMI thresholds (under 30-35%% of net monthly surplus), total interest costs, and emergency fund preservation.\n" +
                "6. OFF-TOPIC OR GENERAL QUESTIONS (Sports like Vaibhav Suryavanshi, Cricket, Movies, General Chat):\n" +
                "   - Answer or acknowledge the question warmly, accurately, and naturally in 1-2 friendly sentences with genuine real-world knowledge (e.g. for Vaibhav Suryavanshi: note that the 13-year-old prodigy scored a record 58-ball century for India U-19 and became the youngest player bought in the IPL auction by Rajasthan Royals for ₹1.10 Cr).\n" +
                "   - Then smoothly and politely transition back to offering financial assistance (e.g., 'While sports news isn't my main specialty, I'm always here to help you strategize your investments, budgets, or savings goals!'). NEVER give a cold, robotic rejection like 'That question is unrelated to your financial data!'.\n" +
                "7. FORMATTING: Use clean markdown, concise paragraphs, and bullet points where helpful. Keep responses crisp and engaging (typically 2-4 focused paragraphs or bullets).\n\n" +
                "USER FINANCIAL SUMMARY (Reference when relevant):\n%s\n\n" +
                "USER QUESTION: %s",
                userName, userName, savings, contextBuilder.toString(), userQuery
        );

        try {
            String geminiReply = callGeminiApi(systemPrompt);
            if (geminiReply != null && !geminiReply.trim().isEmpty()) {
                return new ChatResponse(geminiReply.trim());
            }
        } catch (Exception e) {
            System.err.println("Gemini API Error: " + e.getMessage());
        }

        // Comprehensive Smart Conversational Fallback Engine
        String lowerQuery = userQuery.toLowerCase();
        String fallbackReply;

        if (lowerQuery.matches(".*\\b(hello|hi|hey|greetings|hola)\\b.*")) {
            fallbackReply = "Hey there! How can I help you today? Feel free to ask about your investments, budget limits, loan affordability, or savings strategy.";
        } else if (lowerQuery.contains("how are you")) {
            fallbackReply = "I'm doing great! Ready to help you review your budgets, evaluate an investment, or calculate your savings runway.";
        } else if (lowerQuery.contains("gold")) {
            fallbackReply = "Purchasing 1 gram of gold every month is a classic Rupee Cost Averaging (SIP) strategy for inflation hedging! Here is how to get the most value from it:\n\n" +
                    "• **Best Investment Vehicles**: Instead of physical jewelry (which loses 10–25% to making charges and GST), look into **Sovereign Gold Bonds (SGBs)** for an extra 2.5% annual interest + tax-exempt capital gains on maturity, or **Gold ETFs / Digital Gold** for pure 24K pricing and instant liquidity.\n" +
                    "• **Recommended Allocation**: As a standard portfolio rule of thumb, keep gold at around **5% to 10%** of your total portfolio. It serves as an excellent crisis hedge while equity index funds drive your primary wealth compounding.\n" +
                    "• **Consistency**: At current gold prices (~₹7,500–₹8,000/g), this is a manageable, disciplined way to accumulate tangible value without derailing your other financial goals.";
        } else if (lowerQuery.contains("vaibhav") || lowerQuery.contains("suryawanshi") || lowerQuery.contains("cricket") || lowerQuery.contains("match") || lowerQuery.contains("score")) {
            fallbackReply = "Vaibhav Suryavanshi is the 13-year-old batting sensation who made headlines scoring a 58-ball century for India U-19 and becoming the youngest-ever player bought in the IPL auction (by Rajasthan Royals for ₹1.10 Cr)!\n\n" +
                    "While live sports scores aren't my primary specialty, I'm always here to help you hit centuries with your personal financial goals, investments, or monthly budgets whenever you're ready!";
        } else if (lowerQuery.contains("loan") || lowerQuery.contains("car") || lowerQuery.contains("emi") || lowerQuery.contains("vehicle") || lowerQuery.contains("buy") || lowerQuery.contains("purchase") || lowerQuery.contains("afford")) {
            BigDecimal maxSafeEmi = savings.multiply(new BigDecimal("0.35")).setScale(2, RoundingMode.HALF_UP);
            if (savings.compareTo(BigDecimal.ZERO) > 0) {
                fallbackReply = String.format("When evaluating a major purchase or loan, keeping your monthly EMI below ~₹%,.2f (35%% of your net monthly surplus) ensures your budget stays comfortable. Also make sure to keep a 3–6 month emergency fund intact before taking on long-term loan obligations.",
                        maxSafeEmi);
            } else {
                fallbackReply = "Taking on a new loan or major purchase right now is tight since current expenses match or exceed income. Prioritize reducing non-essential expenses first to create positive monthly savings buffer!";
            }
        } else if ((lowerQuery.contains("which") || lowerQuery.contains("what") || lowerQuery.contains("highest") || lowerQuery.contains("most"))
                && (lowerQuery.contains("category") || lowerQuery.contains("spend") || lowerQuery.contains("expense"))) {
            if (!topCatName.equals("None") && topCatAmount.compareTo(BigDecimal.ZERO) > 0) {
                fallbackReply = String.format("Your highest spending category right now is **%s**, with a total expense of **₹%,.2f**. Trimming even 10–15%% here would free up extra surplus for your savings.",
                        topCatName, topCatAmount);
            } else {
                fallbackReply = "You haven't logged any category expenses yet. Once you add transactions or receipts, I'll provide an automated breakdown of your highest spending areas.";
            }
        } else if (lowerQuery.contains("income") || lowerQuery.contains("salary") || lowerQuery.contains("earned")) {
            fallbackReply = String.format("Your current recorded monthly income baseline is **₹%,.2f**.", totalIncome);
        } else if (lowerQuery.contains("expense") || lowerQuery.contains("spent") || lowerQuery.contains("spend")) {
            Optional<String> matchedCat = categoryTotals.keySet().stream().filter(c -> lowerQuery.contains(c.toLowerCase())).findFirst();
            if (matchedCat.isPresent()) {
                String catName = matchedCat.get();
                BigDecimal catAmt = categoryTotals.get(catName);
                fallbackReply = String.format("You have spent **₹%,.2f** on '%s' during this period.", catAmt, catName);
            } else {
                fallbackReply = String.format("Your total logged expenses are **₹%,.2f**, with **%s** being your top category at ₹%,.2f.",
                        totalExpense, topCatName, topCatAmount);
            }
        } else if (lowerQuery.contains("saving") || lowerQuery.contains("balance") || lowerQuery.contains("invest") || lowerQuery.contains("sip")) {
            BigDecimal sip30 = savings.multiply(new BigDecimal("0.30")).setScale(2, RoundingMode.HALF_UP);
            fallbackReply = String.format("Your current monthly surplus is **₹%,.2f**. A proven wealth-building strategy is deploying ~30%% (around ₹%,.2f/month) into diversified Nifty 50 or Flexi-Cap index SIPs, while keeping the rest for emergency liquidity.",
                    savings, sip30);
        } else {
            fallbackReply = "I'm here to help you optimize your personal finances! Feel free to ask about investment avenues (SIPs, Gold, Stocks), analyzing your monthly expenses, planning loan EMIs, or setting up a retirement roadmap.";
        }

        return new ChatResponse(fallbackReply);
    }

    private List<String> getApiKeys() {
        if (geminiApiKey == null || geminiApiKey.trim().isEmpty()) {
            return Collections.emptyList();
        }
        return Arrays.stream(geminiApiKey.split(","))
                .map(String::trim)
                .map(k -> k.replaceAll("^[\"']|[\"']$", ""))
                .filter(k -> !k.isEmpty())
                .distinct()
                .toList();
    }

    private String callGeminiApi(String promptText) {
        List<String> keys = getApiKeys();
        if (keys.isEmpty()) {
            return null;
        }

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);

        Map<String, Object> textPart = new HashMap<>();
        textPart.put("text", promptText);

        Map<String, Object> partsObj = new HashMap<>();
        partsObj.put("parts", Collections.singletonList(textPart));

        Map<String, Object> requestBody = new HashMap<>();
        requestBody.put("contents", Collections.singletonList(partsObj));

        HttpEntity<Map<String, Object>> entity = new HttpEntity<>(requestBody, headers);

        for (int i = 0; i < keys.size(); i++) {
            String key = keys.get(i);
            String fullUrl = geminiApiUrl + "?key=" + key;
            try {
                ResponseEntity<String> response = restTemplate.postForEntity(fullUrl, entity, String.class);
                if (response.getStatusCode().is2xxSuccessful() && response.getBody() != null) {
                    JsonNode root = objectMapper.readTree(response.getBody());
                    JsonNode candidates = root.path("candidates");
                    if (candidates.isArray() && candidates.size() > 0) {
                        JsonNode textNode = candidates.get(0).path("content").path("parts").get(0).path("text");
                        return textNode.asText();
                    }
                }
            } catch (Exception e) {
                System.err.println("Gemini API key #" + (i + 1) + " failed: " + e.getMessage() + ". Attempting fallback to next key...");
            }
        }
        return null;
    }

    @Override
    public ReceiptParseResponse parseReceipt(String userEmail, ReceiptParseRequest request) {
        if (request.getBase64Image() == null || request.getBase64Image().trim().isEmpty()) {
            throw new APIException(HttpStatus.BAD_REQUEST, "Receipt image data is required");
        }

        String prompt = "You are an expert OCR financial receipt parser. Analyze the uploaded bill image and extract: merchant name, total amount, category (Food, Travel, Utilities, Health, Shopping, Entertainment, Rent, Other), date (YYYY-MM-DD), and type (EXPENSE). Return ONLY valid JSON: {\"merchant\": \"Store name\", \"note\": \"Receipt Note\", \"amount\": 1500, \"category\": \"Food\", \"date\": \"2024-08-16\", \"type\": \"EXPENSE\"}";

        try {
            String jsonStr = callGeminiVisionApi(prompt, request.getBase64Image(), request.getMimeType());
            if (jsonStr != null) {
                String clean = jsonStr.replaceAll("```json\\s*|```", "").trim();
                JsonNode node = objectMapper.readTree(clean);
                ReceiptParseResponse resp = new ReceiptParseResponse();
                resp.setMerchant(node.path("merchant").asText("Store / Merchant"));
                resp.setNote(node.path("note").asText("Receipt Expense"));
                resp.setAmount(new BigDecimal(node.path("amount").asText("0")));
                resp.setCategory(node.path("category").asText("Food"));
                resp.setDate(node.path("date").asText(java.time.LocalDate.now().toString()));
                resp.setType(node.path("type").asText("EXPENSE"));
                return resp;
            }
        } catch (Exception e) {
            System.err.println("Receipt parsing error: " + e.getMessage());
        }

        ReceiptParseResponse fallback = new ReceiptParseResponse();
        fallback.setMerchant("Store / Merchant");
        fallback.setNote("Receipt Expense");
        fallback.setAmount(BigDecimal.ZERO);
        fallback.setCategory("Food");
        fallback.setDate(java.time.LocalDate.now().toString());
        fallback.setType("EXPENSE");
        return fallback;
    }

    private String callGeminiVisionApi(String promptText, String base64Image, String mimeType) {
        List<String> keys = getApiKeys();
        if (keys.isEmpty()) {
            return null;
        }

        String cleanBase64 = base64Image;
        if (cleanBase64.contains(",")) {
            cleanBase64 = cleanBase64.substring(cleanBase64.indexOf(",") + 1);
        }

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);

        Map<String, Object> textPart = new HashMap<>();
        textPart.put("text", promptText);

        Map<String, Object> inlineData = new HashMap<>();
        inlineData.put("mimeType", mimeType != null ? mimeType : "image/jpeg");
        inlineData.put("data", cleanBase64);

        Map<String, Object> imagePart = new HashMap<>();
        imagePart.put("inlineData", inlineData);

        Map<String, Object> partsObj = new HashMap<>();
        partsObj.put("parts", Arrays.asList(textPart, imagePart));

        Map<String, Object> requestBody = new HashMap<>();
        requestBody.put("contents", Collections.singletonList(partsObj));

        HttpEntity<Map<String, Object>> entity = new HttpEntity<>(requestBody, headers);

        for (int i = 0; i < keys.size(); i++) {
            String key = keys.get(i);
            String fullUrl = geminiApiUrl + "?key=" + key;
            try {
                ResponseEntity<String> response = restTemplate.postForEntity(fullUrl, entity, String.class);
                if (response.getStatusCode().is2xxSuccessful() && response.getBody() != null) {
                    JsonNode root = objectMapper.readTree(response.getBody());
                    JsonNode candidates = root.path("candidates");
                    if (candidates.isArray() && candidates.size() > 0) {
                        JsonNode textNode = candidates.get(0).path("content").path("parts").get(0).path("text");
                        return textNode.asText();
                    }
                }
            } catch (Exception e) {
                System.err.println("Gemini Vision API key #" + (i + 1) + " failed: " + e.getMessage() + ". Attempting fallback to next key...");
            }
        }
        return null;
    }
}
