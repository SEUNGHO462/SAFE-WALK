import React from 'react';
import {createRoot} from 'react-dom/client';
import ProtectedPage from '../components/ProtectedPage.jsx';
import FacilityMap from '../pages/FacilityMap.jsx';
import '../styles/common.css';
import '../pages/FacilityMap.css';
createRoot(document.getElementById('root')).render(<ProtectedPage active="map"><FacilityMap/></ProtectedPage>);
