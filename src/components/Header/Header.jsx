import Button from "../Button/Button";
import Paragraf from "../Paragraf/Paragraf";
import "./style.css";

const Header = () => {
     return <header>
          HEADER
          <Button title='Header' bg='yellow' />
          <Paragraf>
               Lorem.
          </Paragraf>
     </header>;
};

export default Header;