// TS IMPORTS
import type { NextApiRequest, NextApiResponse } from 'next';

/* +++++++++++++++++++++++++++++++++++++++++++
  GLOBAL SCRIPT
  +++++++++++++++++++++++++++++++++++++++++++ */
const URL = process.env.VERIFY_PRODUCT_URL || '';
const KEY = process.env.VERIFY_PRODUCT_KEY || '';

// Response Type:
interface MainRes {
  data?: { state: number; times: number };
  error?: string;
}

/* +++++++++++++++++++++++++++++++++++++++++++
  MAIN EXPORT
  +++++++++++++++++++++++++++++++++++++++++++ */
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<MainRes>,
) {
  if (req.method === 'POST') {
    // A valid code is 9003359466966219
    const { code } = req.body;

    try {
      const response = await fetch(
        `${URL}?Key=${KEY}&FWCode=${code}&Lang=en-gb`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
        },
      );

      if (!response.ok) {
        throw new Error('Something went wrong!');
      }

      const data = await response.json();
      const { State: state, Times: times } = data;

      res.status(200).json({ data: { state, times } });
    } catch (error: any) {
      if (error) {
        res.status(404).json({ error });
      }
      res.status(404).json({ error: 'Something went wrong!' });
    }
  }
}
