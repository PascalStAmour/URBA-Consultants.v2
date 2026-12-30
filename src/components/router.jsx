import { createBrowserRouter, Navigate } from "react-router";

import App from "../pages/app";
import Accueil from "../pages/accueil";
import Contact from "../pages/contact";
import Equipe from "../pages/equipe";
import Expertise from "../pages/expertise";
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
        path: "contact",
        Component: Contact,
        handle: { title: "Contact" },
      },
      {
        path: "*",
        Component: NotFound,
        handle: { title: "Page introuvable" },
      },
    ],
  },
];

export const Router = createBrowserRouter(routes);

