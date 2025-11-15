'use client'

import { useActionState } from "react"

type FormStateType = {
  fieldErrors?: {
    message?: string,
  }
}

export default function UseActionStateForm() {
  const action = async (formData: FormData): Promise<FormStateType> => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const message = formData.get('message') || '';
    if (message === '') {
      return {
        fieldErrors: {
          message: 'メッセージは必須です'
        }
      }
    }
    return {}
  }

  const [state, formAction, isPending] = useActionState((_prevState: FormStateType, formData: FormData) => {
    return action(formData);
  }, {});

  return (
    <form action={formAction}>
      <input name="message" />
      <button type="submit" disabled={isPending}>{isPending ? '送信中...' : '送信'}</button>
      {state.fieldErrors?.message && state.fieldErrors.message}
    </form>
  )
}