import { createRoot } from "react-dom/client";
// import App from "../EX5/App";
import { Provider } from "react-redux";
// import {store} from "../EX5/usersSlice"
import App from "../hna/app";
import { store } from "../hna/UserSlice";

createRoot(document.getElementById("root")).render(
    <Provider store={store}>
        <App />
    </Provider>
);
