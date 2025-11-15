'use client'

import { ErrorBoundary } from "react-error-boundary";

export default function ErrorBoundaryForm() {
  const action = async (formData: FormData) => {
    throw new Error();
  }

  return (
    <ErrorBoundary fallback={<p>エラーです</p>}>
      <form action={action}>
        <input name="message" />
        <button type="submit">送信</button>
      </form>
    </ErrorBoundary>
  );
}