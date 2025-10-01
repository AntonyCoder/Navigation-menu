import { NavLink } from "react-router-dom";

function MenuItem({ link }) {

    const { to, name } = link;
    
    return (
        <NavLink to={to} className={({ isActive }) => isActive ? 'menu__item-active menu__item' : 'menu__item'}>
            {name}
        </NavLink>
    )
}

export default MenuItem;