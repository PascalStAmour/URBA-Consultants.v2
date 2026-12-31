import { Outlet } from "react-router";
import Header from "../components/header";
import Footer from "../components/footer";

/**
 * Définit le conteneur principal de l'application. Tous les éléments
 * compris seront partagés par les pages de celle-ci. 
 * @returns 
 */
const App = () => {
  return (
    <div className="flex min-h-dvh flex-col">
        <Header/>
        <main className="flex flex-col flex-1 mt-22">
            <Outlet/>
        </main>
        <Footer/>
    </div>
  )
}

export default App