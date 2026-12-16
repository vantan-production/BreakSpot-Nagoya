type loginRequest = {
  email: string;
  password: string;
};

type loginResponse = {
  success: boolean;
  // メールアドレスやパスワードが違うとき true。通信の失敗では付かない
  rejected?: boolean;
  message?: string;
  data?: {
    user_id: number;
    user_name: string;
    token: string;
  };
};

export const login = async (req: loginRequest): Promise<loginResponse> => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/user/login`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // 入力エラーのときも、HTML ではなく JSON で返してもらう
          Accept: "application/json",
        },
        body: JSON.stringify(req),
      }
    );

    const result = await response.json();
    if (!response.ok) {
      return {
        success: false,
        rejected: response.status === 401 || response.status === 422,
        message: result.message,
      };
    }

    return result;
  } catch (error) {
    console.error(error);
    return { success: false };
  }
};
