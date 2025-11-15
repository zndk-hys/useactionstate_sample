'use client'

import { useState } from "react";

type FormStateType = {
  message: string;
};

const initialFormState = {
  message: '',
}

export default function KeepDataForm02() {
  const [fields, setFields] = useState<FormStateType>(initialFormState);

  const formAction = async (formData: FormData) => {
    const message = formData.get('message');
    console.log(message);
  }

  return (
    <form action={formAction}>
      <input
        name="message"
        value={fields.message}
        onChange={e =>
          setFields({ ...fields, message: e.currentTarget.value })
        }
      />
      <button type="submit">送信</button>
    </form>
  )
}