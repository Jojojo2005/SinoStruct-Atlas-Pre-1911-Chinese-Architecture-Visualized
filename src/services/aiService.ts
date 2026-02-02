
const API_KEY = import.meta.env.VITE_QWEN_API_KEY;
const API_URL = 'https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions';

export interface Message {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export const sendMessageToQwen = async (messages: Message[]) => {
  if (!API_KEY) {
    console.error('Qwen API Key is missing. Please set VITE_QWEN_API_KEY in your .env file.');
    return {
      error: 'API Key Missing',
      message: '请先在 .env 文件中配置 VITE_QWEN_API_KEY。 (Please configure VITE_QWEN_API_KEY in .env file.)'
    };
  }

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({
        model: 'qwen-plus',
        messages: messages,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error?.message || 'Failed to call Qwen API');
    }

    const data = await response.json();
    return {
      content: data.choices[0].message.content,
    };
  } catch (error: any) {
    console.error('Error calling Qwen API:', error);
    return {
      error: 'API Call Failed',
      message: error.message || '调用 AI 出错，请稍后再试。 (Error calling AI, please try again later.)'
    };
  }
};
