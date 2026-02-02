import React from 'react'
import { Route, BrowserRouter as Router, Switch } from 'react-router-dom'
import DashboardPage from './pages/DashboardPage'
import MachineDetailPage from './pages/MachineDetailPage'
import Layout from './pages/Layout'

const App: React.FC = () => {
	return (
		<Router>
			<Layout>
				<Switch>
					<Route exact path='/' component={DashboardPage} />
					<Route path='/machine/:id' component={MachineDetailPage} />
				</Switch>
			</Layout>
		</Router>
	)
}

export default App
