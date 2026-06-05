interface HeaderProps {
    point?: string;
    username?: string;
}
const Header = ({point}:HeaderProps) => {
  return (
    <>
      <h1>This is header - {point}</h1>
    </>
  );
};

export default Header;
