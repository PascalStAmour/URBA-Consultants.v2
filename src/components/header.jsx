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
    const navRoutes = routes[0].children.filter(
        (route) => route.path !== "*" && route.handle?.title
    );

    return (
        <nav className="fixed inset-x-0 top-0 z-50 border-b border-black/5 bg-paper">
            <div className="flex max-w-[1240px] h-22 items-center justify-between gap-8 mx-auto px-6">
                <Logo/>
                <div className="flex items-center gap-8 mr-4">
                    {navRoutes.map(route => (
                            <NavLink
                                key={route.path}
                                to={route.path}
                                className="relative cursor-pointer text-[15px] font-medium text-ink transition-colors duration-300 hover:text-[#CE2029] after:absolute after:bottom-[-5px] after:left-0 after:h-[2px] after:w-0 after:bg-[#CE2029] after:transition-all after:duration-300 hover:after:w-full"
                            >
                                {route.handle.title}
                            </NavLink>
                        ))}
                    <Button className="group flex items-center gap-3 bg-forest px-5 py-3 cursor-pointer text-[14px] font-semibold text-white transition-colors duration-300 hover:bg-forest-light">Parlons de votre projet</Button>
                </div>
            </div>
        </nav>
    );
};

export default Header;


