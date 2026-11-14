import NavBar from "../../components/NavBar.jsx";
import Footer from "../../components/Footer.jsx";

const About = () => {
    return (
        <>
            <NavBar />

            {/* About Introduction */}
            <section className="bg-white py-10 px-4">
                <div className="max-w-4xl mx-auto flex flex-col items-center text-center gap-6">

                    <div className="space-y-3">
                        <span className="text-blue-700 font-semibold uppercase tracking-widest text-sm">
                            About Us
                        </span>

                        <h1 className="text-3xl md:text-5xl font-bold text-blue-950">
                            About Investment Tracker
                        </h1>

                        <h2 className="text-xl md:text-2xl font-semibold text-blue-800">
                            Take Control of Your Investments
                        </h2>
                    </div>

                    <div className="max-w-3xl space-y-4 text-gray-600 leading-8 text-base md:text-lg">
                        <p className="text-lg text-blue-950 leading-8">
                            Investment Tracker is a personal investment management
                            platform designed to help individuals monitor, understand,
                            and manage their investments from one place.
                        </p>

                        <p className="text-lg text-blue-950 leading-8">
                            We believe that building wealth requires more than simply
                            buying shares or other investment assets. It requires
                            discipline, proper record-keeping, continuous monitoring,
                            and informed decision-making.
                        </p>

                        <p className="text-lg text-blue-950 leading-8">
                            Our platform provides investors with a convenient way to
                            keep track of their investment activities, monitor portfolio
                            performance, and understand how their investments are
                            progressing over time.
                        </p>
                    </div>
                </div>
            </section>

            {/* Our Mission */}
            <section className="bg-orange-50 py-10 px-4">
                <div className="max-w-3xl mx-auto flex flex-col items-center text-center gap-4">

                    <span className="text-blue-700 font-semibold uppercase tracking-widest text-sm">
                        Our Purpose
                    </span>

                    <h2 className="text-3xl md:text-4xl font-bold text-blue-950">
                        Our Mission
                    </h2>

                    <p className="text-lg text-gray-600 leading-8">
                        Our mission is to make investment tracking simple,
                        accessible, and meaningful.
                    </p>

                    <p className="text-base md:text-lg text-gray-600 leading-8">
                        We aim to provide individuals with the tools they need
                        to understand their portfolios, monitor their financial
                        progress, and make more informed investment decisions.
                    </p>
                </div>
            </section>

            {/* What We Offer */}
            <section className="bg-white py-10 px-4">
                <div className="max-w-5xl mx-auto flex flex-col items-center text-center gap-8">

                    <div className="space-y-3">
                        <span className="text-blue-700 font-semibold uppercase tracking-widest text-sm">
                            Our Services
                        </span>

                        <h2 className="text-3xl md:text-4xl font-bold text-blue-950">
                            What We Offer
                        </h2>

                        <p className="text-gray-600 text-lg max-w-2xl">
                            Everything you need to manage, monitor, and understand
                            your investments in one place.
                        </p>
                    </div>

                    {/* Feature Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">

                        {/* Investment Management */}
                        <div className="bg-slate-50 p-6 rounded-xl shadow-sm hover:shadow-md transition">
                            <h3 className="text-xl font-semibold text-blue-950 mb-3">
                                Investment Management
                            </h3>

                            <p className="text-gray-600 leading-7">
                                Keep records of your investments, including stocks
                                and exchange-traded funds (ETFs), across different markets.
                            </p>
                        </div>

                        {/* Portfolio Tracking */}
                        <div className="bg-slate-50 p-6 rounded-xl shadow-sm hover:shadow-md transition">
                            <h3 className="text-xl font-semibold text-blue-950 mb-3">
                                Portfolio Tracking
                            </h3>

                            <p className="text-gray-600 leading-7">
                                Monitor your investment holdings and keep track
                                of how your portfolio changes over time.
                            </p>
                        </div>

                        {/* Performance Monitoring */}
                        <div className="bg-slate-50 p-6 rounded-xl shadow-sm hover:shadow-md transition">
                            <h3 className="text-xl font-semibold text-blue-950 mb-3">
                                Performance Monitoring
                            </h3>

                            <p className="text-gray-600 leading-7">
                                Understand your investment progress and evaluate
                                the performance of your holdings.
                            </p>
                        </div>

                        {/* Profit and Loss Analysis */}
                        <div className="bg-slate-50 p-6 rounded-xl shadow-sm hover:shadow-md transition">
                            <h3 className="text-xl font-semibold text-blue-950 mb-3">
                                Profit and Loss Analysis
                            </h3>

                            <p className="text-gray-600 leading-7">
                                Understand your realised and unrealised gains or losses
                                and gain better insight into the performance of your investments.
                            </p>
                        </div>

                        {/* Market Price Updates */}
                        <div className="bg-slate-50 p-6 rounded-xl shadow-sm hover:shadow-md transition">
                            <h3 className="text-xl font-semibold text-blue-950 mb-3">
                                Market Price Updates
                            </h3>

                            <p className="text-gray-600 leading-7">
                                Update investment prices to get a clearer picture
                                of your current portfolio value and performance.
                            </p>
                        </div>

                        {/* Transaction Tracking */}
                        <div className="bg-slate-50 p-6 rounded-xl shadow-sm hover:shadow-md transition">
                            <h3 className="text-xl font-semibold text-blue-950 mb-3">
                                Transaction Tracking
                            </h3>

                            <p className="text-gray-600 leading-7">
                                Record your investment purchases and sales. Monitor
                                your transaction history and keep track of how your
                                investment holdings change over time.
                            </p>
                        </div>

                    </div>
                </div>
            </section>

            {/* Our Vision */}
            <section className="bg-orange-50 py-10 px-4">
                <div className="max-w-4xl mx-auto flex flex-col items-center text-center gap-4">

                    <h2 className="text-3xl font-bold text-blue-950">
                        Our Vision
                    </h2>

                    <p className="text-lg text-blue-950 leading-8">
                        We envision a future where individuals have better access
                        to the information and tools needed to manage their investments
                        confidently.
                    </p>

                    <p className="text-lg text-blue-950 leading-8">
                        We want to make investment monitoring less complicated,
                        helping users develop better financial habits and take a
                        more structured approach to building long-term wealth.
                    </p>
                </div>
            </section>

            {/* Our Commitment */}
            <section className="bg-white py-10 px-4">
                <div className="max-w-4xl mx-auto flex flex-col items-center text-center gap-4">

                    <h2 className="text-3xl font-bold text-blue-950">
                        Our Commitment
                    </h2>

                    <p className="text-lg text-blue-950 leading-8">
                        We are committed to providing a simple, practical, and
                        user-friendly investment tracking experience.
                    </p>

                    <p className="text-lg text-blue-950 leading-8">
                        Investment Tracker is designed to support your investment
                        decisions by organising relevant information and presenting
                        your portfolio performance clearly.
                    </p>
                </div>
            </section>

            {/* Call to Action and Disclaimer */}
            <section className="bg-orange-50 py-10 px-4">
                <div className="max-w-4xl mx-auto flex flex-col items-center text-center gap-5">

                    <h2 className="text-2xl font-semibold text-blue-950">
                        Your investments. Your records. Your progress.
                    </h2>

                    <p className="text-blue-950 text-lg">
                        Start taking a more organised approach to managing
                        your investments with Investment Tracker.
                    </p>

                    <p className="text-sm text-gray-500 leading-6 border-t border-orange-200 pt-5">
                        Investment Tracker is an investment tracking and portfolio
                        management tool. It does not execute trades or provide
                        personalised financial or investment advice. Investment
                        decisions remain the responsibility of the individual investor.
                    </p>

                </div>
            </section>
            <Footer />
        </>
    );
};

export default About;