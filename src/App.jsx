import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom'
import { ListPage } from './ListPage'
import { Egy } from './Egy'
import { DenmarkStrait } from './DenmarkStrait'

import './App.css'

export const App = () => {
  return (
    <>
      <Router>
        <nav className="navbar navbar-expand-sm navbar-dark bg-dark">
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav">
              <li className="nav-item">
                <NavLink to={'/'}>
                  <span className="nav-link">Csatahajók</span>
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink to={'/denmark'}>
                  <span className="nav-link">A Denmark Strait csata</span>
                </NavLink>
              </li>
            </ul>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<ListPage />} />
          <Route path="/egy/:hajoNev" element={<Egy />} />
          <Route path="/denmark" element={<DenmarkStrait />} />
        </Routes>
      </Router>
    </>
  )
}

export default App
