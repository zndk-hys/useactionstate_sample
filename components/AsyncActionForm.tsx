'use client'

export default function AsyncActionForm() {
  const action = async (formData: FormData) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
  }

  return (
    <form action={action}>
      <input name="message" />
      <button type="submit">送信</button>
    </form>
  )
}