
import React from "react";
import { BrowserRouter as Link } from 'react-router-dom';

function Menu() {
  return (
    <nav aria-label="Main Navigation">
            <ul>

                <li><a href="/" aria-current="page">Home</a></li>
                <li><a href="/about">About</a></li>
                <li><a href="/login">Login</a></li>
            </ul>
    </nav>
  );
}

export default Menu;
