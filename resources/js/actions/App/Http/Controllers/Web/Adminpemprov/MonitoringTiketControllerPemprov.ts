import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Web\Adminpemprov\MonitoringTiketControllerPemprov::index
 * @see app/Http/Controllers/Web/Adminpemprov/MonitoringTiketControllerPemprov.php:16
 * @route '/admin/monitoring'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/monitoring',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\Adminpemprov\MonitoringTiketControllerPemprov::index
 * @see app/Http/Controllers/Web/Adminpemprov/MonitoringTiketControllerPemprov.php:16
 * @route '/admin/monitoring'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Adminpemprov\MonitoringTiketControllerPemprov::index
 * @see app/Http/Controllers/Web/Adminpemprov/MonitoringTiketControllerPemprov.php:16
 * @route '/admin/monitoring'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\Adminpemprov\MonitoringTiketControllerPemprov::index
 * @see app/Http/Controllers/Web/Adminpemprov/MonitoringTiketControllerPemprov.php:16
 * @route '/admin/monitoring'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\Adminpemprov\MonitoringTiketControllerPemprov::index
 * @see app/Http/Controllers/Web/Adminpemprov/MonitoringTiketControllerPemprov.php:16
 * @route '/admin/monitoring'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\Adminpemprov\MonitoringTiketControllerPemprov::index
 * @see app/Http/Controllers/Web/Adminpemprov/MonitoringTiketControllerPemprov.php:16
 * @route '/admin/monitoring'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\Adminpemprov\MonitoringTiketControllerPemprov::index
 * @see app/Http/Controllers/Web/Adminpemprov/MonitoringTiketControllerPemprov.php:16
 * @route '/admin/monitoring'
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
* @see \App\Http\Controllers\Web\Adminpemprov\MonitoringTiketControllerPemprov::kinerjaIndex
 * @see app/Http/Controllers/Web/Adminpemprov/MonitoringTiketControllerPemprov.php:23
 * @route '/admin/kinerja'
 */
export const kinerjaIndex = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: kinerjaIndex.url(options),
    method: 'get',
})

kinerjaIndex.definition = {
    methods: ["get","head"],
    url: '/admin/kinerja',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\Adminpemprov\MonitoringTiketControllerPemprov::kinerjaIndex
 * @see app/Http/Controllers/Web/Adminpemprov/MonitoringTiketControllerPemprov.php:23
 * @route '/admin/kinerja'
 */
kinerjaIndex.url = (options?: RouteQueryOptions) => {
    return kinerjaIndex.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Adminpemprov\MonitoringTiketControllerPemprov::kinerjaIndex
 * @see app/Http/Controllers/Web/Adminpemprov/MonitoringTiketControllerPemprov.php:23
 * @route '/admin/kinerja'
 */
kinerjaIndex.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: kinerjaIndex.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\Adminpemprov\MonitoringTiketControllerPemprov::kinerjaIndex
 * @see app/Http/Controllers/Web/Adminpemprov/MonitoringTiketControllerPemprov.php:23
 * @route '/admin/kinerja'
 */
kinerjaIndex.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: kinerjaIndex.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\Adminpemprov\MonitoringTiketControllerPemprov::kinerjaIndex
 * @see app/Http/Controllers/Web/Adminpemprov/MonitoringTiketControllerPemprov.php:23
 * @route '/admin/kinerja'
 */
    const kinerjaIndexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: kinerjaIndex.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\Adminpemprov\MonitoringTiketControllerPemprov::kinerjaIndex
 * @see app/Http/Controllers/Web/Adminpemprov/MonitoringTiketControllerPemprov.php:23
 * @route '/admin/kinerja'
 */
        kinerjaIndexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: kinerjaIndex.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\Adminpemprov\MonitoringTiketControllerPemprov::kinerjaIndex
 * @see app/Http/Controllers/Web/Adminpemprov/MonitoringTiketControllerPemprov.php:23
 * @route '/admin/kinerja'
 */
        kinerjaIndexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: kinerjaIndex.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    kinerjaIndex.form = kinerjaIndexForm
/**
* @see \App\Http\Controllers\Web\Adminpemprov\MonitoringTiketControllerPemprov::laporanIndex
 * @see app/Http/Controllers/Web/Adminpemprov/MonitoringTiketControllerPemprov.php:30
 * @route '/admin/laporan'
 */
export const laporanIndex = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: laporanIndex.url(options),
    method: 'get',
})

laporanIndex.definition = {
    methods: ["get","head"],
    url: '/admin/laporan',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\Adminpemprov\MonitoringTiketControllerPemprov::laporanIndex
 * @see app/Http/Controllers/Web/Adminpemprov/MonitoringTiketControllerPemprov.php:30
 * @route '/admin/laporan'
 */
laporanIndex.url = (options?: RouteQueryOptions) => {
    return laporanIndex.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Adminpemprov\MonitoringTiketControllerPemprov::laporanIndex
 * @see app/Http/Controllers/Web/Adminpemprov/MonitoringTiketControllerPemprov.php:30
 * @route '/admin/laporan'
 */
laporanIndex.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: laporanIndex.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\Adminpemprov\MonitoringTiketControllerPemprov::laporanIndex
 * @see app/Http/Controllers/Web/Adminpemprov/MonitoringTiketControllerPemprov.php:30
 * @route '/admin/laporan'
 */
laporanIndex.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: laporanIndex.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\Adminpemprov\MonitoringTiketControllerPemprov::laporanIndex
 * @see app/Http/Controllers/Web/Adminpemprov/MonitoringTiketControllerPemprov.php:30
 * @route '/admin/laporan'
 */
    const laporanIndexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: laporanIndex.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\Adminpemprov\MonitoringTiketControllerPemprov::laporanIndex
 * @see app/Http/Controllers/Web/Adminpemprov/MonitoringTiketControllerPemprov.php:30
 * @route '/admin/laporan'
 */
        laporanIndexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: laporanIndex.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\Adminpemprov\MonitoringTiketControllerPemprov::laporanIndex
 * @see app/Http/Controllers/Web/Adminpemprov/MonitoringTiketControllerPemprov.php:30
 * @route '/admin/laporan'
 */
        laporanIndexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: laporanIndex.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    laporanIndex.form = laporanIndexForm
const MonitoringTiketControllerPemprov = { index, kinerjaIndex, laporanIndex }

export default MonitoringTiketControllerPemprov