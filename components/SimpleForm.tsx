'use client'

export default function SimpleForm() {
  const action = (formData: FormData) => {
    const message = formData.get('message');
    console.log(message);
  }

  return (
    <form action={action}>
      <input name="message" />
      <button type="submit">送信</button>
    </form>
  )
}