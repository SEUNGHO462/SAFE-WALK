import React from 'react';
import {createRoot} from 'react-dom/client';
import Layout from '../components/Layout.jsx';
import Introduction from '../pages/IntroductionEditorial.jsx';
import '../styles/common.css';
import '../pages/IntroductionEditorial.css';
import '../pages/IntroductionContent.css';
createRoot(document.getElementById('root')).render(<div className="editorial-home"><Layout active="home"><Introduction/></Layout></div>);
