import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
/**
* @see \App\Http\Controllers\Web\Adminpemprov\PemprovSlaController::index
 * @see app/Http/Controllers/Web/Adminpemprov/PemprovSlaController.php:14
 * @route '/admin'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\Adminpemprov\PemprovSlaController::index
 * @see app/Http/Controllers/Web/Adminpemprov/PemprovSlaController.php:14
 * @route '/admin'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Adminpemprov\PemprovSlaController::index
 * @see app/Http/Controllers/Web/Adminpemprov/PemprovSlaController.php:14
 * @route '/admin'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\Adminpemprov\PemprovSlaController::index
 * @see app/Http/Controllers/Web/Adminpemprov/PemprovSlaController.php:14
 * @route '/admin'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\Adminpemprov\PemprovSlaController::index
 * @see app/Http/Controllers/Web/Adminpemprov/PemprovSlaController.php:14
 * @route '/admin'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\Adminpemprov\PemprovSlaController::index
 * @see app/Http/Controllers/Web/Adminpemprov/PemprovSlaController.php:14
 * @route '/admin'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\Adminpemprov\PemprovSlaController::index
 * @see app/Http/Controllers/Web/Adminpemprov/PemprovSlaController.php:14
 * @route '/admin'
 */
        indexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    index.form = indexForm
/**
* @see \App\Http\Controllers\Web\Adminpemprov\MonitoringTiketControllerPemprov::monitoring
 * @see app/Http/Controllers/Web/Adminpemprov/MonitoringTiketControllerPemprov.php:16
 * @route '/admin/monitoring'
 */
export const monitoring = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: monitoring.url(options),
    method: 'get',
})

monitoring.definition = {
    methods: ["get","head"],
    url: '/admin/monitoring',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\Adminpemprov\MonitoringTiketControllerPemprov::monitoring
 * @see app/Http/Controllers/Web/Adminpemprov/MonitoringTiketControllerPemprov.php:16
 * @route '/admin/monitoring'
 */
monitoring.url = (options?: RouteQueryOptions) => {
    return monitoring.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Adminpemprov\MonitoringTiketControllerPemprov::monitoring
 * @see app/Http/Controllers/Web/Adminpemprov/MonitoringTiketControllerPemprov.php:16
 * @route '/admin/monitoring'
 */
monitoring.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: monitoring.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\Adminpemprov\MonitoringTiketControllerPemprov::monitoring
 * @see app/Http/Controllers/Web/Adminpemprov/MonitoringTiketControllerPemprov.php:16
 * @route '/admin/monitoring'
 */
monitoring.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: monitoring.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\Adminpemprov\MonitoringTiketControllerPemprov::monitoring
 * @see app/Http/Controllers/Web/Adminpemprov/MonitoringTiketControllerPemprov.php:16
 * @route '/admin/monitoring'
 */
    const monitoringForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: monitoring.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\Adminpemprov\MonitoringTiketControllerPemprov::monitoring
 * @see app/Http/Controllers/Web/Adminpemprov/MonitoringTiketControllerPemprov.php:16
 * @route '/admin/monitoring'
 */
        monitoringForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: monitoring.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\Adminpemprov\MonitoringTiketControllerPemprov::monitoring
 * @see app/Http/Controllers/Web/Adminpemprov/MonitoringTiketControllerPemprov.php:16
 * @route '/admin/monitoring'
 */
        monitoringForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: monitoring.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    monitoring.form = monitoringForm
/**
* @see \App\Http\Controllers\Web\Adminpemprov\MonitoringTiketControllerPemprov::kinerja
 * @see app/Http/Controllers/Web/Adminpemprov/MonitoringTiketControllerPemprov.php:23
 * @route '/admin/kinerja'
 */
export const kinerja = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: kinerja.url(options),
    method: 'get',
})

kinerja.definition = {
    methods: ["get","head"],
    url: '/admin/kinerja',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\Adminpemprov\MonitoringTiketControllerPemprov::kinerja
 * @see app/Http/Controllers/Web/Adminpemprov/MonitoringTiketControllerPemprov.php:23
 * @route '/admin/kinerja'
 */
kinerja.url = (options?: RouteQueryOptions) => {
    return kinerja.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Adminpemprov\MonitoringTiketControllerPemprov::kinerja
 * @see app/Http/Controllers/Web/Adminpemprov/MonitoringTiketControllerPemprov.php:23
 * @route '/admin/kinerja'
 */
kinerja.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: kinerja.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\Adminpemprov\MonitoringTiketControllerPemprov::kinerja
 * @see app/Http/Controllers/Web/Adminpemprov/MonitoringTiketControllerPemprov.php:23
 * @route '/admin/kinerja'
 */
kinerja.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: kinerja.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\Adminpemprov\MonitoringTiketControllerPemprov::kinerja
 * @see app/Http/Controllers/Web/Adminpemprov/MonitoringTiketControllerPemprov.php:23
 * @route '/admin/kinerja'
 */
    const kinerjaForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: kinerja.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\Adminpemprov\MonitoringTiketControllerPemprov::kinerja
 * @see app/Http/Controllers/Web/Adminpemprov/MonitoringTiketControllerPemprov.php:23
 * @route '/admin/kinerja'
 */
        kinerjaForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: kinerja.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\Adminpemprov\MonitoringTiketControllerPemprov::kinerja
 * @see app/Http/Controllers/Web/Adminpemprov/MonitoringTiketControllerPemprov.php:23
 * @route '/admin/kinerja'
 */
        kinerjaForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: kinerja.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    kinerja.form = kinerjaForm
/**
* @see \App\Http\Controllers\Web\Adminpemprov\MonitoringTiketControllerPemprov::laporan
 * @see app/Http/Controllers/Web/Adminpemprov/MonitoringTiketControllerPemprov.php:30
 * @route '/admin/laporan'
 */
export const laporan = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: laporan.url(options),
    method: 'get',
})

laporan.definition = {
    methods: ["get","head"],
    url: '/admin/laporan',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\Adminpemprov\MonitoringTiketControllerPemprov::laporan
 * @see app/Http/Controllers/Web/Adminpemprov/MonitoringTiketControllerPemprov.php:30
 * @route '/admin/laporan'
 */
laporan.url = (options?: RouteQueryOptions) => {
    return laporan.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Adminpemprov\MonitoringTiketControllerPemprov::laporan
 * @see app/Http/Controllers/Web/Adminpemprov/MonitoringTiketControllerPemprov.php:30
 * @route '/admin/laporan'
 */
laporan.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: laporan.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\Adminpemprov\MonitoringTiketControllerPemprov::laporan
 * @see app/Http/Controllers/Web/Adminpemprov/MonitoringTiketControllerPemprov.php:30
 * @route '/admin/laporan'
 */
laporan.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: laporan.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\Adminpemprov\MonitoringTiketControllerPemprov::laporan
 * @see app/Http/Controllers/Web/Adminpemprov/MonitoringTiketControllerPemprov.php:30
 * @route '/admin/laporan'
 */
    const laporanForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: laporan.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\Adminpemprov\MonitoringTiketControllerPemprov::laporan
 * @see app/Http/Controllers/Web/Adminpemprov/MonitoringTiketControllerPemprov.php:30
 * @route '/admin/laporan'
 */
        laporanForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: laporan.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\Adminpemprov\MonitoringTiketControllerPemprov::laporan
 * @see app/Http/Controllers/Web/Adminpemprov/MonitoringTiketControllerPemprov.php:30
 * @route '/admin/laporan'
 */
        laporanForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: laporan.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    laporan.form = laporanForm
const admin = {
    index: Object.assign(index, index),
monitoring: Object.assign(monitoring, monitoring),
kinerja: Object.assign(kinerja, kinerja),
laporan: Object.assign(laporan, laporan),
}

export default admin