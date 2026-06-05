interface FooterProps {
  content?: string;
}
function Footer({ content }: FooterProps) {
  return <div>Footer is {content}</div>;
}

export default Footer;