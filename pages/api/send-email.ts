// MAIN IMPORTS
import sgMail from '@sendgrid/mail';

// TS IMPORTS
import type { NextApiRequest, NextApiResponse } from 'next';
import { MailDataRequired } from '@sendgrid/mail';
import { EmailReqData, DBWriteReqData } from '../../src/common/types';

/* +++++++++++++++++++++++++++++++++++++++++++
  GLOBAL SCRIPT
  +++++++++++++++++++++++++++++++++++++++++++ */
const ADMIN_DOMAIN = process.env.SENDGRID_ADMIN_DOMAIN || '';
// TODO: Change back
// const ADMIN_EMAIL = process.env.ADMIN_EMAIL || '';
const ADMIN_EMAIL = 'thedarkshadow_14@hotmail.com';

// HANDLING API KEY
let apiKeyError = '';
const API_KEY = process.env.SENDGRID_API_KEY || '';

if (!API_KEY) {
  apiKeyError = 'API key error';
}

sgMail.setApiKey(API_KEY);

// Response Type:
export interface MainRes {
  item_id?: string;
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
    if (apiKeyError) {
      res.status(404).json({ error: apiKeyError });
      return;
    }

    const {
      adminEmailReqData: {
        templateId: adminTemplateId,
        dynamicTemplateData: adminDynamicTemplateData,
      },
      dbReqData: { table_name, item_id_name, to_write },
      userEmailReqData,
    }: {
      adminEmailReqData: EmailReqData;
      dbReqData: DBWriteReqData;
      userEmailReqData: EmailReqData | null;
    } = req.body;

    // TRY HTTPS (So we can use http for localhost)
    const host = req.headers.host;
    let url = 'https://' + host;
    try {
      await fetch(url + '/api/ping');
    } catch (err) {
      url = 'http://' + host;
    }

    try {
      // CREATE DATABASE ENTRY
      const writeResponseJSON = await fetch(`${url}/api/db-calls/write`, {
        method: 'POST',
        body: JSON.stringify({
          table_name,
          item_id_name,
          to_write,
        }),
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!writeResponseJSON.ok) {
        throw new Error('Something went wrong! Could not write record.');
      }

      // Check if successful
      const writeResponse = await writeResponseJSON.json();
      if (writeResponse.statusCode !== 200) {
        throw new Error(writeResponse.error);
      }
      const { item_id: item_id_value } = writeResponse;

      // SEND ADMIN EMAIL
      const itemIdName = item_id_name
        .split('_')
        .map(myStr => myStr.charAt(0).toUpperCase() + myStr.slice(1))
        .join(' ');

      adminDynamicTemplateData.item_id = item_id_value;
      adminDynamicTemplateData.item_id_name = itemIdName;
      const adminMsg: MailDataRequired = {
        to: ADMIN_EMAIL,
        from: ADMIN_DOMAIN,
        templateId: adminTemplateId,
        dynamicTemplateData: adminDynamicTemplateData,
      };

      await sgMail.send(adminMsg);

      // SEND USER EMAIL:
      if (userEmailReqData) {
        const {
          email: userEmail,
          templateId: userTemplateId,
          dynamicTemplateData: userDynamicTemplateData,
        } = userEmailReqData;
        userDynamicTemplateData.item_id = item_id_value;
        userDynamicTemplateData.item_id_name = itemIdName;

        const userMsg: MailDataRequired = {
          to: userEmail,
          from: ADMIN_DOMAIN,
          templateId: userTemplateId,
          dynamicTemplateData: userDynamicTemplateData,
        };
        await sgMail.send(userMsg);
        res.status(200).json({ item_id: item_id_value });
      } else {
        res.status(200).json({ item_id: item_id_value });
      }
    } catch (error: any) {
      if (error.response) {
        res.status(409).json({ error: error.response.body });
      } else if (error) {
        res.status(409).json({ error });
      } else {
        res.status(409).json({ error: 'Something went wrong!' });
      }
    }
  }
}
