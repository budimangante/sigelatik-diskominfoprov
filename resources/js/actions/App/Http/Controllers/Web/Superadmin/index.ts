import SuperAdminController from './SuperAdminController'
import KategoriTiketController from './KategoriTiketController'
import PrioritasTiketController from './PrioritasTiketController'
import DaftarTiketController from './DaftarTiketController'
import SuperadminForwardController from './SuperadminForwardController'
import SlaMonitoringController from './SlaMonitoringController'
import NotifikasiController from './NotifikasiController'
import PerangkatDaerahController from './PerangkatDaerahController'
const Superadmin = {
    SuperAdminController: Object.assign(SuperAdminController, SuperAdminController),
KategoriTiketController: Object.assign(KategoriTiketController, KategoriTiketController),
PrioritasTiketController: Object.assign(PrioritasTiketController, PrioritasTiketController),
DaftarTiketController: Object.assign(DaftarTiketController, DaftarTiketController),
SuperadminForwardController: Object.assign(SuperadminForwardController, SuperadminForwardController),
SlaMonitoringController: Object.assign(SlaMonitoringController, SlaMonitoringController),
NotifikasiController: Object.assign(NotifikasiController, NotifikasiController),
PerangkatDaerahController: Object.assign(PerangkatDaerahController, PerangkatDaerahController),
}

export default Superadmin