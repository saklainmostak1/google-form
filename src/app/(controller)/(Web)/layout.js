'use client'
import WebFooter from '@/app/(view)/(web)/web-layout/footer/page';
import WebHeader from '@/app/(view)/(web)/web-layout/header/page';
import React, { useEffect } from 'react';
import 'rsuite/dist/rsuite.min.css';


const WebTemplate = ({ children }) => {

 



    return (
        <div>
            <WebHeader></WebHeader>
          
            {children}
           

            <WebFooter></WebFooter>
        </div>
    );
};

export default WebTemplate;