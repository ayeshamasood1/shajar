import { Link, NavLink } from 'react-router-dom';
import { useTheme } from '../../utils/themeUtils';

const Navbar = () => {
    const { toggleTheme, themeConfig } = useTheme();

    return (
        <nav className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-md shadow-md sticky top-0 z-50 transition-colors duration-300">
            <div className="max-w-screen-xl mx-auto flex items-center justify-between p-4">
                <Link to="/" className="flex items-center space-x-2">
                    <img src="/img/hand.png.png" className="w-12" alt="Shajar Hope Alliance Logo" />
                    <span className="text-xl font-bold text-green-700 dark:text-green-400">Shajar Hope Alliance</span>
                </Link>
                <ul className="hidden md:flex space-x-6 font-medium">
                    <li>
                        <NavLink 
                            to="/" 
                            className={({ isActive }) => 
                                isActive 
                                    ? "text-green-600 dark:text-green-400 font-bold" 
                                    : "text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 transition-colors"
                            }
                        >
                            Home
                        </NavLink>
                    </li>
                    <li>
                        <NavLink 
                            to="/about" 
                            className={({ isActive }) => 
                                isActive 
                                    ? "text-green-600 dark:text-green-400 font-bold"
                                    : "text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 transition-colors"
                            }
                        >
                            About
                        </NavLink>
                    </li>
                    <li>
                        <NavLink 
                            to="/contact" 
                            className={({ isActive }) => 
                                isActive 
                                    ? "text-green-600 dark:text-green-400 font-bold"
                                    : "text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 transition-colors"
                            }
                        >
                            Contact
                        </NavLink>
                    </li>
                    <li>
                        <NavLink 
                            to="/manage" 
                            className={({ isActive }) => 
                                isActive 
                                    ? "text-green-600 dark:text-green-400 font-bold"
                                    : "text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 transition-colors"
                            }
                        >
                            Manage
                        </NavLink>
                    </li>
                </ul>
                <div className="flex items-center space-x-3">
                    <button 
                        onClick={toggleTheme} 
                        className="text-xl p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors" 
                        title={themeConfig.label}
                    >
                        {themeConfig.icon}
                    </button>
                    <Link to="/auth/login" className="text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 transition-colors">Sign In</Link>
                    <Link to="/auth/register" className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm font-medium">Sign Up</Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
