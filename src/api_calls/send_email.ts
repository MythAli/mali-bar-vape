// TS IMPORTS
import { EmailData, EmailReqData, DBWriteReqData } from '../common/types';
import { MainRes } from '../../pages/api/send-email';

/* +++++++++++++++++++++++++++++++++++++++++++
  GLOBAL SCRIPT
  +++++++++++++++++++++++++++++++++++++++++++ */
const USER_TEMPLATE_ID = process.env.NEXT_PUBLIC_MAIN_USER_TEMPLATE_ID || '';
const ADMIN_TEMPLATE_ID = process.env.NEXT_PUBLIC_MAIN_ADMIN_TEMPLATE_ID || '';

/* +++++++++++++++++++++++++++++++++++++++++++
  MAIN FUNCTION
  +++++++++++++++++++++++++++++++++++++++++++ */

const main: (
  adminEmailData: EmailData,
  dbReqData: DBWriteReqData,
  userEmailData: EmailData | null,
) => Promise<MainRes> = async (
  adminEmailData,
  dbReqData,
  userEmailData = null,
) => {
  const adminEmailReqData: EmailReqData = {
    templateId: ADMIN_TEMPLATE_ID,
    ...adminEmailData,
  };

  const userEmailReqData: EmailReqData | null = userEmailData
    ? {
        templateId: USER_TEMPLATE_ID,
        ...userEmailData,
      }
    : null;

  try {
    const responseJSON = await fetch('/api/send-email', {
      method: 'POST',
      body: JSON.stringify({ adminEmailReqData, dbReqData, userEmailReqData }),
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!responseJSON.ok) {
      throw new Error('Something went wrong while attempting to access API!');
    }
    const response: MainRes = await responseJSON.json();
    return response;
  } catch (error: any) {
    if (error) {
      return { error };
    } else {
      return { error: 'Something went wrong!' };
    }
  }
};

export default main;
