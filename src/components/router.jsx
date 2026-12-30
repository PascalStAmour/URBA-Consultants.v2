import { createBrowserRouter, Navigate } from "react-router";

import App from "../pages/app";
import Accueil from "../pages/accueil";
import Contact from "../pages/contact";
import Equipe from "../pages/equipe";
import Expertise from "../pages/expertise";
import Realisation from "../pages/realisation";
import NotFound from "../pages/notfound";

export const routes = [
    {
        path: "/",
        Component: App,
        children: [
            {
                index: true,
                Component: Accueil,
                handle: { title: "Accueil" },
            },
            {
                path: "expertise",
                Component: Expertise,
                handle: { title: "Notre expertise" },
            },
            { 
                path: "equipe",
                Component: Equipe,
                handle: { title: "Notre équipe" },
            },
            {
                path: "realisation",
                Component: Realisation,
                handle: { title: "Réalisation" },
            },
            {
                path: "contact",
                Component: Contact,
                handle: { title: "Réalisation", cacher: true },
            },
            {
                path: "*",
                Component: NotFound,
                handle: { title: "Réalisation", cacher: true },
            },
        ],
    },
];

export const Router = createBrowserRouter(routes);

