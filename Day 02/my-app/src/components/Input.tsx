export default function Input() {
  const logger = (
    event:React.ChangeEvent<HTMLInputElement, HTMLInputElement> | undefined
  ) => {
    console.log(event?.target.value);
  };
  return (
    <div className="my-3">
      <input
        onChange={logger}
        className="border-2 ps-2 py-2"
        type="text"
        placeholder="something..."
      />
    </div>
  );
}
