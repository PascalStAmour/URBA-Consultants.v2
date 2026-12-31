import React from "react";
import { Button } from '@headlessui/react';
import { routes } from "./router";
import { NavLink } from "react-router";
import Logo from "./logo";

/**
 * Barre de navigation de l'application. Utilise les routes utilisées
 * par react-router pour construire ses liens.
 * @returns 
 */
const Header = () => {

    // Filtrer les routes du menu 
    const navRoutes = (routes[0]?.children ?? []).filter(
        (route) => route.path !== "*" && !route.handle?.cacher
    );

    return (
        <nav className="fixed inset-x-0 top-0 z-50 border-b border-black/5 bg-paper">
            <div className="flex max-w-[1240px] h-22 items-center justify-between gap-6 mx-auto px-6">
                <Logo/>
                <div className="flex items-center gap-8 mr-4">
                    {
                        navRoutes.map((route) => (
                            <NavLink
                                key={route.path ?? "accueil"}
                                to={route.index ? "/" : `/${route.path}`}
                                className={({ isActive }) =>
                                    [
                                        "relative cursor-pointer text-[15px] font-medium transition-colors duration-300",
                                        "after:absolute after:bottom-[-5px] after:left-0 after:h-[2px]",
                                        "after:bg-[#CE2029] after:transition-all after:duration-300",
                                        isActive ? "text-[#CE2029] after:w-full": "text-ink after:w-0 hover:text-[#CE2029] hover:after:w-full",
                                    ].join(" ")
                                }
                            >
                                {route.handle.title}
                            </NavLink>
                        )
                    )}
                        <Button
                            as={NavLink}
                            to="/contact"
                            className="inline-flex group flex items-center gap-3 bg-forest px-5 py-3 cursor-pointer text-[14px] font-semibold text-white transition-colors duration-300 hover:bg-forest-light"
                        >
                            Parlons de votre projet
                        </Button>
                    </div>
            </div>
        </nav>
    );
};

export default Header;




