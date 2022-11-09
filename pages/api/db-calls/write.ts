// MAIN IMPORTS
import AWS from 'aws-sdk';

// UTILS IMPORTS
import generateRowId from '../../../src/utils/generate_id';

// TS IMPORTS:
import type { NextApiRequest, NextApiResponse } from 'next';
import { DBWriteReqData, TableNames } from '../../../src/common/types';

/* +++++++++++++++++++++++++++++++++++++++++++
  GLOBAL SCRIPT
  +++++++++++++++++++++++++++++++++++++++++++ */
// AWS INIT
export const awsInit = () => {
  const REGION = process.env.REGION || '';
  const ENDPOINT = process.env.ENDPOINT || '';
  const ACCESS_KEY_ID = process.env.ACCESS_KEY_ID || '';
  const SECRET_ACCESS_KEY = process.env.SECRET_ACCESS_KEY || '';

  interface AwsConfig {
    region: string;
    endpoint: string;
    accessKeyId: string;
    secretAccessKey: string;
  }

  const awsConfig: AwsConfig = {
    region: REGION,
    endpoint: ENDPOINT,
    accessKeyId: ACCESS_KEY_ID,
    secretAccessKey: SECRET_ACCESS_KEY,
  };
  AWS.config.update(awsConfig);
  return new AWS.DynamoDB.DocumentClient();
};

const docClient = awsInit();

// HANDLERS MAIN RETURN
export interface PartRes {
  error?: string;
  message: string;
  statusCode: number | null;
}

// EDITTING MAINRES
interface MainRes extends PartRes {
  item_id?: string;
}

/* +++++++++++++++++++++++++++++++++++++++++++
  MAIN EXPORT
  +++++++++++++++++++++++++++++++++++++++++++ */
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<MainRes>,
) {
  if (req.method === 'POST') {
    const { table_name, item_id_name, to_write }: DBWriteReqData = req.body;

    const to_write_number = Object.keys(to_write).length;

    // Check if no write values were given
    if (!to_write_number) {
      res.status(403).json({
        message: 'No attributes to write were provided',
        error: 'Unauthorized',
        statusCode: 403,
      });
    }

    interface Params {
      TableName: TableNames;
      Item: {
        [key: string]: string | number | boolean;
      };
    }

    const item_id = generateRowId();

    const params: Params = {
      TableName: table_name,
      Item: {
        created: new Date().toISOString(),
        ...to_write,
      },
    };
    params.Item[`${item_id_name}`] = item_id;

    let result: MainRes;
    await docClient.put(params, err => {
      if (err) {
        result = {
          message: err.message,
          error: err.code,
          statusCode: err.statusCode || null,
        };
      } else {
        result = {
          message: `Item Created`,
          statusCode: 200,
          item_id,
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
