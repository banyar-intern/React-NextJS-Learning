const Button = () => {
  const showAlert = (text: string) => {
    alert(text);
  };
  return (
    <>
      <button
        className="text-sm bg-black text-white p-2 rounded-md"
        onClick={() => {
          showAlert("Hello, React");
        }}
      >
        Click me
      </button>
    </>
  );
};

export default Button;
