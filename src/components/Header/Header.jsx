import logo from './../../Image/logo/AFAо.png';
import style from'./header.module.css';
const Header = () => {
return (
    <header className={style.header}>
      <img src={logo} className={style.App_logo} alt="logo" />
    </header>
);
}

export default Header;