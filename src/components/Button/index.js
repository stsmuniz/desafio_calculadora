import { Buttoncontainer } from "./styles";

function Button({label, onClick}) {
  return (
    <Buttoncontainer onClick={onClick}>
      {label}
    </Buttoncontainer>
  );
}

export default Button;
