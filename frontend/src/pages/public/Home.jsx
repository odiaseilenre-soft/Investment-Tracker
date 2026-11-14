import { useNavigate } from "react-router-dom";
import Footer from "../../components/Footer";
import NavBar from "../../components/NavBar";

const Home = () => {

    const navigate = useNavigate();

    const handleClick = () => {
        navigate('/register');
    };

    return (
        <>
         <NavBar />
            <section className="bg-white px-6 pt-28 pb-0">
                 <div className="w-full max-w-6xl mx-auto flex flex-col items-start gap-4">

                    <h2 className="text-blue-500 text-sm md:text-base font-semibold tracking-widest">
                        A SIMPLER WAY TO TRACK YOUR INVESTMENTS
                    </h2>

                    <h1 className="text-blue-950 text-3xl md:text-5xl font-bold leading-tight">
                        Know Where Your Investments Stand.
                    </h1>

                    <h2 className="text-blue-700 text-xl md:text-2xl font-semibold">
                        Understand Your Financial Progress.
                    </h2>

                    <p className="text-gray-600 text-base md:text-lg leading-8 max-w-2xl">
                        Managing investments shouldn't be complicated. Keep track
                        of your stocks and ETFs, record your transactions and
                        monitor your investment performance from one convenient platform.
                    </p>

                    <div className="flex flex-wrap gap-4 mt-4">

                        <button className="bg-orange-600 hover:bg-orange-700 rounded-xl py-3 px-6 text-white font-semibold transition"
                        onClick={handleClick}>
                            Get Started Today
                        </button>

                        <button className="bg-white hover:bg-gray-100 rounded-xl py-1 px-4 text-blue-950 font-semibold border border-blue-950 transition"
                        onClick={() => document.getElementById('features')?.scrollIntoView({
                            behavior: 'smooth'
                        })}>
                            Learn More
                        </button>

                    </div>

                </div>
            </section>
            <section className="px-4 py-8"
            id="features">
                <div className="w-full max-w-6xl mx-auto">
                    <img
                        className="block w-full h-auto"
                        src="/images/investment_tracker.png"
                        alt="Investment performance displayed on a laptop"
                    />
                </div>
            </section>
            <section className="bg-orange-50 px-4 py-8 flex flex-col items-center justify-center">
                <div>
                    <h2 className="text-3xl md:text-4xl text-blue-950 font-bold leading-tight">
                        Everything You Need to Track Your Investment
                    </h2>
                </div>
                <div className="w-full max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="bg-white p-6 mt-4 flex flex-col gap-2 rounded-xl shadow-sm">
                        <img src="/images/performance.png" 
                        className="w-8"/>
                        <h2 className="text-2xl text-blue-950 font-semibold">
                            Portfolio Tracking
                        </h2>
                        <h3 className=" text-blue-900">
                            Monitor your investment holdings.
                        </h3>
                    </div>
                    <div className="bg-white p-6 mt-4 flex flex-col gap-2 rounded-xl shadow-sm">
                        <img
                        className="w-8"
                        src="/images/investment.png"/>
                        <h2 className="text-2xl text-blue-950 font-semibold">
                            Transactions
                        </h2>
                        <h3 className=" text-blue-900">
                            Record your investment purchases and sales.
                        </h3>
                    </div>
                    <div className="bg-white p-6 mt-4 flex flex-col gap-2 rounded-xl shadow-sm">
                        <img 
                        className="w-8"
                        src="/images/perffomance-analysis.png" />
                        <h2 className="text-2xl text-blue-950 font-semibold">
                            Performance Analysis
                        </h2>
                        <h3 className=" text-blue-900">
                            Understand your investment gains and losses.
                        </h3>
                    </div>
                    <div className="bg-white p-6 mt-4 flex flex-col gap-2 rounded-xl shadow-sm">
                        <img
                        className="w-8 bg-orange-50" 
                        src="/images/update.png"/>
                        <h2 className="text-2xl text-blue-950 font-semibold">
                            Market Price Updates
                        </h2>
                        <h3 className=" text-blue-900">
                            Update your investment prices
                        </h3>
                    </div>

                </div>
            </section>
             <section className="bg-white px-4 py-8 flex flex-col items-center justify-center">
                <div>
                    <h2 className="text-3xl md:text-4xl text-blue-950 font-bold leading-tight">
                        How It Works
                    </h2>
                </div>
                <div className="w-full max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white p-6 rounded-xl shadow-sm">
                        <h2 className="text-2xl text-blue-950 font-semibold">
                            Create an account
                        </h2>
                        <h3 className=" text-blue-900 pt-2">
                            Register and set up your investment profile.
                        </h3>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm">
                        <h2 className="text-2xl text-blue-950 font-semibold">
                            Record your investments
                        </h2>
                        <h3 className=" text-blue-900 pt-2">
                            Add your shares and ETFs and record your transactions.
                        </h3>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm">
                        <h2 className="text-2xl text-blue-950 font-semibold">
                            Monitor your progress
                        </h2>
                        <h3 className=" text-blue-900 pt-2">
                            Review portfolio value and investment performance.
                        </h3>
                    </div>

                </div>
            </section>
            <section className="bg-blue-100 px-4 py-8 flex flex-col items-center justify-center">
                <div>
                    <h2 className="text-3xl md:text-4xl text-blue-950 font-bold leading-tight">
                        Your Investments. Your Records. Your Progress.
                    </h2>
                    <h3 className="text-xl text-blue-800">
                        Start managing your investment records with greater clarity and confidence.
                    </h3>
                    <button className="mt-6 bg-orange-600 hover:bg-orange-700 text-white font-semibold px-6 py-3 rounded-xl transition"
                    onClick={handleClick}>
                        Create Your Account
                    </button>
                </div>
            </section>
            <Footer />
        </>
    );
}

export default Home;