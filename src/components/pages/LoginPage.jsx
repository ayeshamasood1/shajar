import { Link } from 'react-router-dom';

const LoginPage = () => {
    return (
        <section className="flex items-center justify-center min-h-[80vh] px-4">
            <div className="bg-white dark:bg-gray-800 p-10 rounded-2xl shadow-xl w-full max-w-md border border-gray-100 dark:border-gray-700 transition-colors">
                <div className="text-center mb-8">
                    <img src="/img/hand.png.png" className="w-16 mx-auto mb-3" alt="logo" />
                    <h1 className="text-2xl font-bold text-green-700 dark:text-green-400">Welcome Back</h1>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Sign in to your account</p>
                </div>
                <form onSubmit={(e) => e.preventDefault()}>
                    <label className="block mb-2 font-medium text-gray-700 dark:text-gray-300 text-sm">Email</label>
                    <input type="email" className="w-full p-2.5 border dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white rounded-lg mb-4 focus:ring-2 focus:ring-green-400 focus:outline-none" placeholder="you@example.com" required />
                    
                    <label className="block mb-2 font-medium text-gray-700 dark:text-gray-300 text-sm">Password</label>
                    <input type="password" className="w-full p-2.5 border dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white rounded-lg mb-6 focus:ring-2 focus:ring-green-400 focus:outline-none" placeholder="••••••••" required />
                    
                    <button className="w-full bg-green-600 text-white p-2.5 rounded-lg hover:bg-green-700 transition-colors font-medium">Sign In</button>
                </form>
                <p className="mt-5 text-center text-gray-500 dark:text-gray-400 text-sm">
                    Don't have an account? <Link to="/auth/register" className="text-green-600 dark:text-green-400 hover:underline font-medium">Sign Up</Link>
                </p>
            </div>
        </section>
    );
};

export default LoginPage;
