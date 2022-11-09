// TS IMPORTS:
import type { NextApiRequest, NextApiResponse } from 'next';

/* +++++++++++++++++++++++++++++++++++++++++++
  MAIN EXPORT
  +++++++++++++++++++++++++++++++++++++++++++ */
export default async function handler(_: NextApiRequest, res: NextApiResponse) {
  res.status(200).json(1);
}
