
import { GoogleGenAI, Type } from "@google/genai";
import { DrugInfo } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getDrugDetails = async (drugName: string): Promise<DrugInfo | null> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `تقديم معلومات مفصلة وشاملة عن الدواء: ${drugName}. يجب أن تكون الإجابة باللغة العربية العلمية الرصينة.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            genericName: { type: Type.STRING },
            class: { type: Type.STRING },
            indications: { type: Type.ARRAY, items: { type: Type.STRING } },
            mechanismOfAction: { type: Type.STRING },
            sideEffects: { type: Type.ARRAY, items: { type: Type.STRING } },
            contraindications: { type: Type.ARRAY, items: { type: Type.STRING } },
            dosage: { type: Type.STRING },
          },
          required: ["name", "genericName", "class", "indications", "mechanismOfAction", "sideEffects", "contraindications", "dosage"]
        },
      },
    });

    return JSON.parse(response.text) as DrugInfo;
  } catch (error) {
    console.error("Error fetching drug details:", error);
    return null;
  }
};

export const getSubjectExplanation = async (subjectName: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `اشرح مادة "${subjectName}" لطلاب كلية الصيدلة. ركز على المفاهيم الأساسية، الأهمية في المهنة، وأهم المواضيع التي يتم دراستها. اجعل التنسيق بصيغة Markdown وبطريقة جذابة ومنظمة.`,
      config: {
        temperature: 0.7,
      },
    });
    return response.text || "عذراً، لم نتمكن من الحصول على الشرح حالياً.";
  } catch (error) {
    console.error("Error fetching subject explanation:", error);
    return "حدث خطأ أثناء محاولة جلب الشرح.";
  }
};

export const chatWithAI = async (message: string, context?: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: message,
      config: {
        systemInstruction: `أنت مساعد تعليمي متخصص لطلاب الصيدلة. اسمك "فارما-بوت". قدم إجابات دقيقة علمياً وباللغة العربية. السياق الحالي: ${context || 'عام'}.`,
      }
    });
    return response.text || "لم أستطع فهم سؤالك جيداً.";
  } catch (error) {
    return "عذراً، هناك مشكلة في الاتصال حالياً.";
  }
};
