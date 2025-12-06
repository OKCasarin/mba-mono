import { createBrowserRouter, RouterProvider } from "react-router";
import { Home } from "../features/home/Home";
import { useTranslationContext } from "../providers/translation/provider/TranslationProvider";
import { Taxons } from "../features/taxons/Taxons";
import { Individuals } from "../features/individuals/Individuals";


export function Routes() {

  const { translation } = useTranslationContext();

  const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/taxons",
    element: <Taxons />,
  },
  {
    path: "/individuals",
    element: <Individuals />,
  },
]);

  return <RouterProvider router={router}/>
}