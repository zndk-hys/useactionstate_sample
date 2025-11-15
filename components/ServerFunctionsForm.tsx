async function action (formData: FormData) {
  "use server"
  const message = formData.get('message');
  console.log(message);
}

export default function ServerFunctionsForm() {
  return (
    <form action={action}>
      <input type="message" />
      <button type="submit">送信</button>
    </form>
  )
}