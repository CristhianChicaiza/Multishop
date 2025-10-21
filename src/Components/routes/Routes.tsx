
import type { JSX } from "react";
import type { Role } from "../../types/auth";

import Shop from "../Pages/Shop";
import ShopDetail from "../Pages/ShopDetail";





import HomePage from "../Pages/HomePage";
import Contact from "../Pages/Contact";
import EnterLogin from "../Pages/User/EnterLogin";
import Ladies from "../Pages/Categories/Woman";
import Woman from "../Pages/Categories/Woman";
import Boys from "../Pages/Categories/Boys";
import Gentlemen from "../Pages/Categories/Gentlemen";
import { Navigate } from "react-router-dom";



// type Role = 'guest' | 'admin';

export type AppRoute = {
     path: string;
     element: JSX.Element;
     role: Role;
};

export const appRoutes: AppRoute[] = [
     { path: "/enterlogin", element: <EnterLogin />, role: 'guest' },
     { path: "/contact", element: <Contact />, role: 'guest' },
     { path: "/homepage", element: <HomePage />, role: 'guest' },
     { path: "/Shop", element: <Shop />, role: 'user' },
     { path: "/shopdetail", element: <ShopDetail />, role: 'guest' },
     { path: "/woman", element: <Woman />, role: 'guest' },
     { path: "/gentlemen", element: <Gentlemen />, role: 'guest' },
     { path: "/boys", element: <Boys />, role: 'guest' },

     { path: "/des", element: <Woman />, role: 'guest' }
];

