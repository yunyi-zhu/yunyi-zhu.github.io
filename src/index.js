import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
// import ReactDOM from 'react-dom';
import { createRoot } from 'react-dom/client';
import App from './App';
import * as serviceWorker from './serviceWorker';

// The woodworking pages moved to their own site at /woodworking/.
// Send old hash links (/#/woodworking/project/2_shoe-rack) there.
const oldWoodworking = window.location.hash.match(/^#\/woodworking(\/.*)?$/);
if (oldWoodworking) {
  const rest = (oldWoodworking[1] || '/').replace(/\/?$/, '/');
  window.location.replace(new URL('woodworking' + rest, window.location.href.split('#')[0]).href);
}

const domNode = document.getElementById('root');
const root = createRoot(domNode);
root.render(
	<Router>
		<App />
	</Router>
);

// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
// Learn more about service workers: https://bit.ly/CRA-PWA
serviceWorker.unregister();
