import React from 'react';
import {createRoot} from 'react-dom/client';
import ProtectedPage from '../components/ProtectedPage.jsx';
import Connections from '../pages/Connections.jsx';
import '../styles/common.css';
import '../pages/Connections.css';
createRoot(document.getElementById('root')).render(<ProtectedPage active="connections"><Connections/></ProtectedPage>);
