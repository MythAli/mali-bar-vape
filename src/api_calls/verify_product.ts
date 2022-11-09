/* +++++++++++++++++++++++++++++++++++++++++++
  MAIN FUNCTION
  +++++++++++++++++++++++++++++++++++++++++++ */
const main: (code: string) => Promise<{
  data?: { state: number; times: number };
  error?: string;
}> = async code => {
  try {
    const responseJSON = await fetch('/api/verify-product', {
      method: 'POST',
      body: JSON.stringify({ code }),
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!responseJSON.ok) {
      throw new Error('Something went wrong while attempting to access API!');
    }

    const response = await responseJSON.json();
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
