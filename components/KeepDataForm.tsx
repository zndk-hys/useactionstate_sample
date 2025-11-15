'use client'

import { useState } from "react";

type FormStateType = {
  message: string;
};

const initialFormState = {
  message: '',
}

export default function KeepDataForm() {
  const [fields, setFields] = useState<FormStateType>(initialFormState);

  const formAction = async (formData: FormData) => {
    const message = formData.get('message');
    console.log(message);
  }

  const wrappedFormAction = async (formData: FormData) => {
    // 送信時の値を状態として保持
    setFields(fields => ({...fields, message: String(formData.get('message') || '')}));
    await formAction(formData);
  }

  return (
    <form action={wrappedFormAction}>
      <input name="message" defaultValue={fields.message} />{/* defaultValueに値を設定 */}
      <button type="submit">送信</button>
    </form>
  )
}