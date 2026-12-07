import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
/**
* @see \App\Http\Controllers\Web\Dinas\DinasOverviewController::index
 * @see app/Http/Controllers/Web/Dinas/DinasOverviewController.php:12
 * @route '/dinas'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/dinas',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\Dinas\DinasOverviewController::index
 * @see app/Http/Controllers/Web/Dinas/DinasOverviewController.php:12
 * @route '/dinas'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Dinas\DinasOverviewController::index
 * @see app/Http/Controllers/Web/Dinas/DinasOverviewController.php:12
 * @route '/dinas'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\Dinas\DinasOverviewController::index
 * @see app/Http/Controllers/Web/Dinas/DinasOverviewController.php:12
 * @route '/dinas'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\Dinas\DinasOverviewController::index
 * @see app/Http/Controllers/Web/Dinas/DinasOverviewController.php:12
 * @route '/dinas'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\Dinas\DinasOverviewController::index
 * @see app/Http/Controllers/Web/Dinas/DinasOverviewController.php:12
 * @route '/dinas'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\Dinas\DinasOverviewController::index
 * @see app/Http/Controllers/Web/Dinas/DinasOverviewController.php:12
 * @route '/dinas'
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
* @see \App\Http\Controllers\Web\Dinas\DinasOverviewController::laporan
 * @see app/Http/Controllers/Web/Dinas/DinasOverviewController.php:22
 * @route '/dinas/laporan'
 */
export const laporan = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: laporan.url(options),
    method: 'get',
})

laporan.definition = {
    methods: ["get","head"],
    url: '/dinas/laporan',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\Dinas\DinasOverviewController::laporan
 * @see app/Http/Controllers/Web/Dinas/DinasOverviewController.php:22
 * @route '/dinas/laporan'
 */
laporan.url = (options?: RouteQueryOptions) => {
    return laporan.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Dinas\DinasOverviewController::laporan
 * @see app/Http/Controllers/Web/Dinas/DinasOverviewController.php:22
 * @route '/dinas/laporan'
 */
laporan.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: laporan.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\Dinas\DinasOverviewController::laporan
 * @see app/Http/Controllers/Web/Dinas/DinasOverviewController.php:22
 * @route '/dinas/laporan'
 */
laporan.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: laporan.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\Dinas\DinasOverviewController::laporan
 * @see app/Http/Controllers/Web/Dinas/DinasOverviewController.php:22
 * @route '/dinas/laporan'
 */
    const laporanForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: laporan.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\Dinas\DinasOverviewController::laporan
 * @see app/Http/Controllers/Web/Dinas/DinasOverviewController.php:22
 * @route '/dinas/laporan'
 */
        laporanForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: laporan.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\Dinas\DinasOverviewController::laporan
 * @see app/Http/Controllers/Web/Dinas/DinasOverviewController.php:22
 * @route '/dinas/laporan'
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
const dinas = {
    index: Object.assign(index, index),
laporan: Object.assign(laporan, laporan),
}

export default dinas