'use client'

import { useState } from "react";

export default function ReceiveDataForm() {
  const [text, setText] = useState('');

  const formAction = (formData: FormData): {text: string} => {
    const message = formData.get('message') || '';
    if (message === '') {
      return { text: 'メッセージは必須です' }
    }
    return { text: 'OK' }
  }

  const wrappedFormAction = (formData: FormData) => {
    setText('');
    const result = formAction(formData);
    setText(result.text);
  }

  return (
    <form action={wrappedFormAction}>
      <input name="message" />
      <button type="submit">送信</button>
      {text}
    </form>
  )
}