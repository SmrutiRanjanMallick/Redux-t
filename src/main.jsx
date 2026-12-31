import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

import { Provider } from "react-redux";
import { createStore } from "redux";
import rootReducer from "./Services/Reducers/Index.jsx";

const store = createStore(rootReducer);

ReactDOM.createRoot(document.getElementById("root")).render(
    <Provider store={store}>
        <App />
    </Provider>
);



//  Work offline.
//  Cache files.
//  Load previously visited pages faster.
//  Support Progressive Web App (PWA) features.
// serviceWorker.unregister();