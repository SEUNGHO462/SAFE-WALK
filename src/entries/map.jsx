import React from 'react';
import {createRoot} from 'react-dom/client';
import Layout from '../components/Layout.jsx';
import FacilityMap from '../pages/FacilityMap.jsx';
import '../styles/common.css';
import '../pages/FacilityMap.css';
createRoot(document.getElementById('root')).render(<Layout active="map"><FacilityMap/></Layout>);
