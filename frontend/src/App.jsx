import { BrowserRouter } from 'react-router-dom';
import AppRoute from './routes/AppRoute.jsx';
import { ToastContainer } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";

function App() {
    return (
        <BrowserRouter>
            <AppRoute />

            <ToastContainer
                position="top-right"
                autoClose={3000}
            />
        </BrowserRouter>
    );
}

export default App;