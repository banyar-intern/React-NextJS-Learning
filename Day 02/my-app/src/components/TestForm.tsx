export default function TestForm() {
  const handelSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log("hello world");
  };
  const handelInput = (
    event: React.ChangeEvent<HTMLInputElement, HTMLInputElement> | undefined,
  ) => {
    console.log(event?.target.value);
  };
  const handelClick = () => {
    alert("Hello World");
  };
  return (
    <form onSubmit={handelSubmit}>
      <input type="text" placeholder="something..." onChange={handelInput} />
      <button type="submit">Submit</button>
      <button onClick={handelClick}>Click me</button>
    </form>
  );
}
