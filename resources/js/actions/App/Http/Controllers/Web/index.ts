import AuthController from './AuthController'
import LacakTicketController from './LacakTicketController'
import Superadmin from './Superadmin'
import PenggunaController from './PenggunaController'
import Adminpemprov from './Adminpemprov'
import Dinas from './Dinas'
import Bidang from './Bidang'
import Teknisi from './Teknisi'
import User from './User'
import TicketMessageController from './TicketMessageController'
const Web = {
    AuthController: Object.assign(AuthController, AuthController),
LacakTicketController: Object.assign(LacakTicketController, LacakTicketController),
Superadmin: Object.assign(Superadmin, Superadmin),
PenggunaController: Object.assign(PenggunaController, PenggunaController),
Adminpemprov: Object.assign(Adminpemprov, Adminpemprov),
Dinas: Object.assign(Dinas, Dinas),
Bidang: Object.assign(Bidang, Bidang),
Teknisi: Object.assign(Teknisi, Teknisi),
User: Object.assign(User, User),
TicketMessageController: Object.assign(TicketMessageController, TicketMessageController),
}

export default Web