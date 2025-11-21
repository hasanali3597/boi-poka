import React from 'react';
import Navebar from '../Commponenst/navebar/Navebar';
import Footer from '../Commponenst/footer/Footer';
import { Outlet } from 'react-router';

const Root = () => {
    return (
        <div>
            <Navebar></Navebar>
            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    );
};

export default Root;