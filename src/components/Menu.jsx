import MenuItem from "./MenuItem";
import { v4 as uuid} from 'uuid';

function Menu() {
    const links = [
        { to: '/', name: 'Главная' },
        { to: '/drift', name: 'Дрифт-такси' },
        { to: '/timeattack', name: 'Time attack' },
        { to: '/forza', name: 'Forza karting' },
    ]
    return (
        <nav className="menu">
            {links.map(item => (
                <MenuItem link={item} key={uuid()}/>
            ))}
        </nav>
    )
}

export default Menu