import 'dotenv/config';

import express from 'express';
import cors from 'cors';
import rateLimit from 'express-rate-limit';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '10kb' }));

const aiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 40,
  message: { success: false, message: 'Too many AI requests. Please try again later.' }
});

app.post('/api/ai/analyze', aiLimiter, async (req, res) => {
  const { defect, component, risk, recommendation } = req.body;

  if (!process.env.NVIDIA_API_KEY) {
    return res.status(500).json({ success: false, message: 'NVIDIA API key not configured on server.' });
  }

  try {
    const response = await fetch('https://integrate.api.nvidia.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.NVIDIA_API_KEY}`
      },
      body: JSON.stringify({
        model: 'meta/llama-3.1-8b-instruct',
        messages: [
          {
            role: 'system',
            content: 'You are an expert amusement ride maintenance engineer. Provide concise, actionable technical analysis for defect reports. Be brief and technical.'
          },
          {
            role: 'user',
            content: `Analyze this ride component defect:\n\nDefect: ${defect}\nComponent: ${component || 'Unknown'}\nRisk: ${risk || 'Unknown'}\nCurrent Recommendation: ${recommendation || 'None'}\n\nRespond in this format:\n1. Technical Explanation: (1-2 sentences)\n2. Immediate Action: (1 sentence)\n3. Urgency: (hours/days/weeks)\n4. Spare Part: (part number if identifiable)`
          }
        ],
        max_tokens: 200,
        temperature: 0.2
      })
    });

    const data = await response.json();
    if (data.error) throw new Error(data.error.message || 'NVIDIA API error');

    const analysis = data.choices?.[0]?.message?.content || 'Analysis unavailable.';

    res.json({
      success: true,
      analysis,
      model: 'meta/llama-3.1-8b-instruct'
    });
  } catch (error) {
    console.error('NVIDIA AI proxy error:', error);
    res.status(500).json({ success: false, message: 'AI analysis failed.' });
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`AI Backend running on http://localhost:${PORT}`);
});
