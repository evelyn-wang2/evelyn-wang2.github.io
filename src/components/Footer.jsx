import "./Footer.css";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";

const Footer = () => {
  return (
    <footer className="footer">
      <ul className="connect">
        <li>
          <a href="https://github.com/evelyn-wang2" target="_blank" rel="noreferrer">
            <FaGithub className="button-icon" aria-hidden="true" />
          </a>
        </li>
        <li>
          <a href="https://www.linkedin.com/in/evelyn-wang2/" target="_blank" rel="noreferrer">
            <FaLinkedin className="button-icon" aria-hidden="true" />
          </a>
        </li>
        <li>
          <a href="mailto:evelynwang07@gmail.com">
            <MdOutlineEmail className="button-icon" aria-hidden="true" />
          </a>
        </li>
      </ul>
      <p>
        &copy; 2027 Evelyn Wang
      </p>
    </footer>
  );
};

export default Footer;