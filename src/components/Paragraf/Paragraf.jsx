import { ssrExportAllKey } from "vite/module-runner";
import "./style.css";

const Paragraf = (props) => {
     return <p className="p">{
          props.children
     }
     </p>;
};
export default Paragraf;