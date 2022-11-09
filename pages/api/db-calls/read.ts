// UTILS IMPORTS
import { awsInit } from './write';

// TS IMPORTS:
import type { NextApiRequest, NextApiResponse } from 'next';
import { DBReadReqData, TableNames } from '../../../src/common/types';
import { MainRes as PartRes } from './delete';

/* +++++++++++++++++++++++++++++++++++++++++++
  GLOBAL SCRIPT
  +++++++++++++++++++++++++++++++++++++++++++ */
// AWS INIT
const docClient = awsInit();

// EDITTING MAINRES
interface MainRes extends PartRes {
  data?: { [key: string]: any };
}

/* +++++++++++++++++++++++++++++++++++++++++++
  MAIN EXPORT
  +++++++++++++++++++++++++++++++++++++++++++ */
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<MainRes>,
) {
  if (req.method === 'POST') {
    const { item_id_name, item_id_value, table_name }: DBReadReqData = req.body;

    interface Params {
      TableName: TableNames;
      Key: { [key: string]: string };
    }
    const params: Params = {
      TableName: table_name,
      Key: {},
    };
    params.Key[item_id_name] = item_id_value;

    let result: MainRes;
    await docClient.get(params, (err, data) => {
      if (err) {
        result = {
          message: err.message,
          error: err.code,
          statusCode: err.statusCode || null,
        };
      } else if (!Object.keys(data).length) {
        result = {
          message: 'Item not found',
          statusCode: 404,
        };
      } else {
        result = {
          message: `Item found`,
          statusCode: 200,
          data: data.Item,
        };
      }
      if (result.statusCode) {
        res.status(result.statusCode).json(result);
      } else {
        res.json(result);
      }
    });
  }
}
