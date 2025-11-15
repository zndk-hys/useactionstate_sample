'use client'

import { FormEventHandler, startTransition } from "react";

export default function KeepDataForm03() {
  const formAction = async (formData: FormData) => {
    const message = formData.get('message');
    console.log(message);
  }

  const handleSubmit: FormEventHandler<HTMLFormElement> = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => formAction(formData));
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="message" />
      <button type="submit">送信</button>
    </form>
  )
}