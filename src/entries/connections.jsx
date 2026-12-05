import React from 'react';
import {createRoot} from 'react-dom/client';
import Layout from '../components/Layout.jsx';
import Connections from '../pages/Connections.jsx';
import '../styles/common.css';
import '../pages/Connections.css';
createRoot(document.getElementById('root')).render(<Layout active="connections"><Connections/></Layout>);
