interface CarProps {
    brand?: string;
    price?: number;
}
const Car = ({ brand, price }: CarProps) => {
  return (
    <>
      <h2>Hi, I am a Car {brand}</h2>
      <p>Car price is {price}</p>
    </>
  );
};

export default Car;
