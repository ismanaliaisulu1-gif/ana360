import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = parseInt(process.env.PORT || '3000', 10);

app.use(express.json());

const apiKey = process.env.GEMINI_API_KEY;
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

// AI: Structure Condition Note
app.post('/api/ai/structure-note', async (req: Request, res: Response) => {
  const { rawText, week = 28, lang = 'kk' } = req.body;
  
  if (!rawText || typeof rawText !== 'string') {
    return res.status(400).json({ error: 'rawText is required' });
  }

  // Fallback deterministic structuring
  const fallbackResponse = {
    complaint: lang === 'kk'
      ? `Жүктіліктің ${week}-аптасындағы сезімдер: ${rawText}`
      : `Ощущения на ${week}-й неделе беременности: ${rawText}`,
    onset: lang === 'kk'
      ? 'Соңғы 24-48 сағат ішінде байқалды'
      : 'Замечено в течение последних 24-48 часов',
    doctorQuestion: lang === 'kk'
      ? 'Бұл белгілер осы мерзімге сәйкес қалыпты ма, әлде қосымша зәр/қан талдауын немесе қан қысымын өлшеу қажет пе?'
      : 'Являются ли эти симптомы нормой для данного срока, или необходимо сдать анализы и контролировать АД?',
    potentialRiskNotice: lang === 'kk'
      ? 'Назар аударыңыз: Бұл AI талдауы медициналық диагноз емес. Кез келген күдікті белгіде дәрігеріңізбен кеңесіңіз.'
      : 'Внимание: Этот анализ ИИ не является диагнозом. При любых сомнениях проконсультируйтесь с врачом.',
    isDemoFallback: true,
  };

  if (!ai) {
    return res.json(fallbackResponse);
  }

  try {
    const prompt = `You are a medical UX assistant for pregnant mothers in a digital companion app called "ANA 360".
The user wrote their raw condition/symptom diary entry: "${rawText}". Current pregnancy week: ${week}. Language requested: ${lang === 'kk' ? 'Kazakh' : 'Russian'}.

CRITICAL MEDICAL SAFETY:
1. Do NOT make medical diagnoses.
2. Do NOT prescribe drugs or therapies.
3. Structure the user's note accurately into 3 distinct sections so the OB/GYN doctor can review it cleanly:
   - complaint: "Не мазалайды?" (What bothers / symptom description)
   - onset: "Қашан басталды?" (When it began / frequency)
   - doctorQuestion: "Дәрігерге сұрағы" (Precise question formulated for the doctor)

Respond ONLY with valid JSON with keys: "complaint", "onset", "doctorQuestion", "potentialRiskNotice"`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const text = response.text?.trim() || '';
    const parsed = JSON.parse(text);
    return res.json({ ...parsed, isDemoFallback: false });
  } catch (err) {
    console.warn('Gemini API call failed, falling back to deterministic response:', err);
    return res.json(fallbackResponse);
  }
});

// AI: Ready for Appointment Report Generation
app.post('/api/ai/visit-report', async (req: Request, res: Response) => {
  const { notes, vitals, questions, week = 28, lang = 'kk' } = req.body;

  const fallbackReport = lang === 'kk'
    ? {
        title: `Дәрігерге арналған жиынтық есеп (${week}-апта)`,
        summary: 'Пациентканың жалпы жағдайы тұрақты. Күнделік жазбалары мен соңғы сезімдері тіркелген.',
        keyPoints: [
          'Қан қысымы және ісіну динамикасы бақылауда',
          'Сұрақтар тізімі дәрігердің жеке қарауына дайын',
          'Жүктілік жолы бойынша жоспарлы зерттеулер орындалу үстінде',
        ],
        questionsForDoctor: questions || [
          '3-триместрдегі физикалық белсенділік пен дәрумендер мөлшері',
          'Келесі жоспарлы УДЗ мерзімі',
        ],
        disclaimer: 'Бұл жиынтық құжат дәрігердің уақытын үнемдеу мақсатында күнделік негізінде автоматты жинақталды. Түпкілікті бағалауды акушер-гинеколог жүргізеді.',
        isDemoFallback: true,
      }
    : {
        title: `Сводный отчет для врача (${week}-я неделя)`,
        summary: 'Общее состояние пациентки стабильное. Данные дневника и последние симптомы сформированы.',
        keyPoints: [
          'Динамика артериального давления и отечности под наблюдением',
          'Список вопросов подготовлен к очному приему',
          'Плановые скрининги выполняются по графику ведения беременности',
        ],
        questionsForDoctor: questions || [
          'Допустимая физическая нагрузка в 3-м триместре',
          'Сроки следующего планового УЗИ',
        ],
        disclaimer: 'Сводный отчет сформирован автоматически на основе записей дневника для оптимизации времени приема.',
        isDemoFallback: true,
      };

  if (!ai) {
    return res.json(fallbackReport);
  }

  try {
    const prompt = `Generate a concise, well-structured clinical visit prep summary for the OB-GYN doctor.
Week: ${week}. Language: ${lang === 'kk' ? 'Kazakh' : 'Russian'}.
Notes: ${JSON.stringify(notes || [])}.
Vitals: ${JSON.stringify(vitals || {})}.
Questions: ${JSON.stringify(questions || [])}.

Return ONLY valid JSON with keys:
"title", "summary", "keyPoints" (array of strings), "questionsForDoctor" (array of strings), "disclaimer"`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const parsed = JSON.parse(response.text?.trim() || '{}');
    return res.json({ ...parsed, isDemoFallback: false });
  } catch (err) {
    return res.json(fallbackReport);
  }
});

// AI: Butterfly Assistant Chat
app.post('/api/ai/butterfly-chat', async (req: Request, res: Response) => {
  const { message, week = 28, lang = 'kk' } = req.body;

  const fallbackAnswer = lang === 'kk'
    ? `Сәлем, анашым! 🦋 Мен сенің кішкентай серігіңмін. ${week}-аптада сәбиің белсенді қозғалып, анасының даусын естиді. Егер қандай да бір физикалық ауырсыну немесе белгілер мазаласа, міндетті түрде дәрігеріңізбен бөлісуді ұсынамын. Саған және сәбиіңе махаббат пен жылулық тілеймін!`
    : `Привет, будущая мама! 🦋 Я твоя верная бабочка-помощница. На ${week}-й неделе малыш активно растет и слышит твой нежный голос. Если тебя беспокоят тревожные симптомы, обязательно поделись ими с врачом на приеме. Спокойствия и радости вам с малышом!`;

  if (!ai) {
    return res.json({ answer: fallbackAnswer, isDemoFallback: true });
  }

  try {
    const prompt = `You are "Көбелек AI" (Butterfly AI companion) in ANA 360 pregnancy app.
You are speaking warmly, gently, reassuringly to an expectant mother at week ${week} of pregnancy.
Language: ${lang === 'kk' ? 'Kazakh' : 'Russian'}.
Her message: "${message}".

Rules:
1. Warm, poetic, gentle, comforting tone.
2. Under 80 words.
3. NEVER prescribe medical treatment, diagnose diseases, or contradict doctor care. Always gently advise consulting her obstetrician for physical concerns.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: prompt,
    });

    return res.json({
      answer: response.text?.trim() || fallbackAnswer,
      isDemoFallback: false,
    });
  } catch (err) {
    return res.json({ answer: fallbackAnswer, isDemoFallback: true });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`ANA 360 server running on http://0.0.0.0:${port}`);
  });
}

startServer();
