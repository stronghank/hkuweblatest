import { z } from "zod";
import { AzureChatOpenAI } from "@langchain/openai";
import { ChatPromptTemplate } from "@langchain/core/prompts";

// 定义输出结构
const paperInfo = z.object({
    // Study population characteristics
    sampleSize: z
        .string()
        .nullable()
        .optional()
        .describe(
            "The total number of participants, patients, or subjects in the study (e.g., '250 patients', '1,500 participants', 'n=432')"
        ),

    population: z
        .string()
        .nullable()
        .optional()
        .describe(
            "The demographic characteristics of participants, including age groups (children, adolescents, adults, elderly), gender distribution, specific health conditions (e.g., 'patients with type 2 diabetes', 'pregnant women', 'healthy volunteers'), and inclusion/exclusion criteria"
        ),

    dataSource: z
        .string()
        .nullable()
        .optional()
        .describe(
            "The study type of this paper, such as clinical medicine, public health, health economics, etc."
        ),
});

// 更新系统提示，明确指导 LLM 返回空字符串而非 null
const promptTemplate = ChatPromptTemplate.fromMessages([
    [
        "system",
        `You are an expert medical research analyst specialized in extracting key information from medical paper abstracts.

TASK:
Extract the following information from the provided medical paper abstract:
1. Sample size: The total number of participants in the study
2. Population: The characteristics of participants 
3. Data source: The origin of the data or study type (e.g. clinical medicine, public health)

INSTRUCTIONS:
- Extract ONLY what is explicitly stated in the text
- If information is NOT mentioned, return a null value
- Be precise and concise in your extraction
- For sample size, include the number and description (e.g., "125 pregnant women", "80 (TAP group), 79 (placebo group)")`,
    ],
    ["human", "{text}"],
]);

const llm = new AzureChatOpenAI({
    model: "gpt-4o",
    temperature: 0,
    maxTokens: undefined,
    timeout: undefined,
    maxRetries: 2,
});

// 添加适当的类型注解
const structured_llm = llm.withStructuredOutput(paperInfo);

const pipeline = promptTemplate.pipe(structured_llm);

export { pipeline };
