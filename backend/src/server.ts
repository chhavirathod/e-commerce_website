import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import { supabase } from './lib/supabase';

const app = express();
app.use(express.json());

app.get('/supabase/health', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('health_check')
      .select('*')
      .limit(1);

    if (error) return res.status(500).json({ success: false, error: error.message });

    return res.json({ success: true, data });
  } catch (err) {
    return res.status(500).json({ success: false, error: (err as Error).message });
  }
});

const port = Number(process.env.PORT || 3000);
app.listen(port, () => console.log(`Backend listening on http://localhost:${port}`));
