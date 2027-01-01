import { Button, Disclosure, DisclosureButton, DisclosurePanel } from "@headlessui/react";
import { NavLink } from "react-router";
import { routes } from "./router";
import Logo from "./logo";

/** Barre de navigation responsive construite à partir des routes de l’application. */
const Header = () => {
  const navRoutes = (routes[0]?.children ?? []).filter(
    (route) => route.path !== "*" && !route.handle?.cacher,
  );

  const linkTo = (route) => (route.index ? "/" : `/${route.path}`);
  const linkClass = ({ isActive }) =>
    [
      "relative py-2 text-[15px] font-medium transition-colors duration-200",
      "after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-[#CE2029] after:transition-all after:duration-200",
      isActive
        ? "text-[#CE2029] after:w-full"
        : "text-ink after:w-0 hover:text-[#CE2029] hover:after:w-full",
    ].join(" ");

  return (
    <Disclosure
      as="nav"
      aria-label="Navigation principale"
      className="fixed inset-x-0 top-0 z-50 border-b border-black/5 bg-paper"
    >
      {({ open, close }) => (
        <>
          <div className="mx-auto flex h-20 max-w-[1240px] items-center justify-between gap-4 px-4 sm:px-6 lg:gap-6">
            <Logo />

            <div className="hidden items-center gap-5 xl:gap-8 lg:flex">
              {navRoutes.map((route) => (
                <NavLink key={route.path ?? "accueil"} to={linkTo(route)} className={linkClass}>
                  {route.handle.title}
                </NavLink>
              ))}
              <Button
                as={NavLink}
                to="/contact"
                className="inline-flex min-h-12 items-center justify-center whitespace-nowrap bg-forest px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-light"
              >
                Parlons de votre projet
              </Button>
            </div>

            <DisclosureButton
              className="inline-flex size-11 shrink-0 items-center justify-center border border-ink/15 text-forest outline-offset-4 transition hover:bg-forest/5 focus-visible:outline-2 focus-visible:outline-copper lg:hidden"
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            >
              <span className="sr-only">{open ? "Fermer le menu" : "Ouvrir le menu"}</span>
              <span aria-hidden="true" className="flex w-5 flex-col gap-[5px]">
                <span className={`h-0.5 w-full bg-current transition-transform ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
                <span className={`h-0.5 w-full bg-current transition-transform ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
              </span>
            </DisclosureButton>
          </div>

          <DisclosurePanel className="max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-black/5 bg-paper px-4 pb-5 pt-3 shadow-lg sm:px-6 lg:hidden">
            <div className="mx-auto flex max-w-[1240px] flex-col items-stretch gap-1">
              {navRoutes.map((route) => (
                <NavLink
                  key={route.path ?? "accueil"}
                  to={linkTo(route)}
                  onClick={close}
                  className={({ isActive }) =>
                    `border-b border-black/5 py-3 text-[15px] font-medium transition-colors ${
                      isActive ? "text-[#CE2029]" : "text-ink hover:text-[#CE2029]"
                    }`
                  }
                >
                  {route.handle.title}
                </NavLink>
              ))}
              <NavLink
                to="/contact"
                onClick={close}
                className="mt-3 inline-flex min-h-12 items-center justify-center bg-forest px-5 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-forest-light"
              >
                Parlons de votre projet
              </NavLink>
            </div>
          </DisclosurePanel>
        </>
      )}
    </Disclosure>
  );
};

export default Header;
