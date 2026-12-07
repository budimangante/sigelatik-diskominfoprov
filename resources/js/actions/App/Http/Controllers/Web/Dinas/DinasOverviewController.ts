import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../../wayfinder'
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
* @see \App\Http\Controllers\Web\Dinas\DinasOverviewController::laporanIndex
 * @see app/Http/Controllers/Web/Dinas/DinasOverviewController.php:22
 * @route '/dinas/laporan'
 */
export const laporanIndex = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: laporanIndex.url(options),
    method: 'get',
})

laporanIndex.definition = {
    methods: ["get","head"],
    url: '/dinas/laporan',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\Dinas\DinasOverviewController::laporanIndex
 * @see app/Http/Controllers/Web/Dinas/DinasOverviewController.php:22
 * @route '/dinas/laporan'
 */
laporanIndex.url = (options?: RouteQueryOptions) => {
    return laporanIndex.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Dinas\DinasOverviewController::laporanIndex
 * @see app/Http/Controllers/Web/Dinas/DinasOverviewController.php:22
 * @route '/dinas/laporan'
 */
laporanIndex.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: laporanIndex.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\Dinas\DinasOverviewController::laporanIndex
 * @see app/Http/Controllers/Web/Dinas/DinasOverviewController.php:22
 * @route '/dinas/laporan'
 */
laporanIndex.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: laporanIndex.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\Dinas\DinasOverviewController::laporanIndex
 * @see app/Http/Controllers/Web/Dinas/DinasOverviewController.php:22
 * @route '/dinas/laporan'
 */
    const laporanIndexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: laporanIndex.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\Dinas\DinasOverviewController::laporanIndex
 * @see app/Http/Controllers/Web/Dinas/DinasOverviewController.php:22
 * @route '/dinas/laporan'
 */
        laporanIndexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: laporanIndex.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\Dinas\DinasOverviewController::laporanIndex
 * @see app/Http/Controllers/Web/Dinas/DinasOverviewController.php:22
 * @route '/dinas/laporan'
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
const DinasOverviewController = { index, laporanIndex }

export default DinasOverviewController