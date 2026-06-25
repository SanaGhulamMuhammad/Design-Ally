// pages/WorkPage.jsx
import React from 'react';

import PackagesIntro from '../components/packages/PackagesIntro';
import LogoPackages from '../components/packages/LogoPackages';
import WebPackages from '../components/packages/WebPackages';
import EcommercePackages from '../components/packages/EcommercePackages';
import SeoPackages from '../components/packages/SeoPackages';
import SmmPackages from '../components/packages/SmmPackages';
import CvPackages from '../components/packages/CvPackages';


export default function PackagesPage() {
  return (
    <main>
     
          <section className="panel"> <PackagesIntro/></section>
          <section className="panel"><LogoPackages/></section>
         <section className="panel"><WebPackages/></section> 
       <section className="panel">  <EcommercePackages/></section>  
         <section className="panel">   <SeoPackages/></section>  
         <section className="panel">   <SmmPackages/></section>  
         <section className="panel">  <CvPackages/></section>  
         
        </main>
  );
}