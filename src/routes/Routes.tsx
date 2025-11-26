import { createBrowserRouter, RouterProvider } from "react-router";
import { Home } from "../features/home/Home";
import { useTranslationContext } from "../services/translation/provider/TranslationProvider";


export function Routes() {

  const { translation } = useTranslationContext();

  const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/list",
    element: <div>List</div>,
  },
  {
    path: "/filter",
    element: <div>filter</div>,
  },
]);

  return <RouterProvider router={router}/>
}