import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Activity, History, LogIn, LogOut, User } from 'lucide-react';

const Navbar = () => {
    const location = useLocation();
    const token = localStorage.getItem('token'); // Simple auth check for now

    const isActive = (path) => location.pathname === path;

    const NavLink = ({ to, icon: Icon, children }) => (
        <Link to={to}>
            <motion.div
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${isActive(to)
                        ? 'bg-purple-500/20 text-purple-300'
                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
            >
                <Icon size={18} />
                <span className="font-medium">{children}</span>
            </motion.div>
        </Link>
    );

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
            <div className="max-w-7xl mx-auto glass-card flex items-center justify-between px-6 py-3">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-cyan-500 flex items-center justify-center shadow-glow">
                        <Activity className="text-white" size={24} />
                    </div>
                    <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                        TruthSeeker
                    </span>
                </Link>

                {/* Links */}
                <div className="flex items-center gap-2">
                    <NavLink to="/" icon={Activity}>Predict</NavLink>
                    {token && <NavLink to="/history" icon={History}>History</NavLink>}
                </div>

                {/* Auth */}
                <div className="flex items-center gap-4 pl-6 border-l border-white/10">
                    {token ? (
                        <button
                            onClick={() => {
                                localStorage.removeItem('token');
                                window.location.reload();
                            }}
                            className="flex items-center gap-2 text-gray-400 hover:text-red-400 transition-colors"
                        >
                            <LogOut size={18} />
                            <span>Logout</span>
                        </button>
                    ) : (
                        <Link to="/login">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="px-5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white font-medium border border-white/10"
                            >
                                Sign In
                            </motion.button>
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
