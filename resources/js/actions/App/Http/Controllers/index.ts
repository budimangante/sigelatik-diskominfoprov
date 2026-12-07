import Web from './Web'
import Api from './Api'
import AdminDashboardController from './AdminDashboardController'
import Teams from './Teams'
import Settings from './Settings'
const Controllers = {
    Web: Object.assign(Web, Web),
Api: Object.assign(Api, Api),
AdminDashboardController: Object.assign(AdminDashboardController, AdminDashboardController),
Teams: Object.assign(Teams, Teams),
Settings: Object.assign(Settings, Settings),
}

export default Controllers