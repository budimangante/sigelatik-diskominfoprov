import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Web\Superadmin\SlaMonitoringController::index
 * @see app/Http/Controllers/Web/Superadmin/SlaMonitoringController.php:12
 * @route '/superadmin/sla/{type}/{level}'
 */
export const index = (args: { type: string | number, level: string | number } | [type: string | number, level: string | number ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/superadmin/sla/{type}/{level}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\Superadmin\SlaMonitoringController::index
 * @see app/Http/Controllers/Web/Superadmin/SlaMonitoringController.php:12
 * @route '/superadmin/sla/{type}/{level}'
 */
index.url = (args: { type: string | number, level: string | number } | [type: string | number, level: string | number ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    type: args[0],
                    level: args[1],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        type: args.type,
                                level: args.level,
                }

    return index.definition.url
            .replace('{type}', parsedArgs.type.toString())
            .replace('{level}', parsedArgs.level.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Superadmin\SlaMonitoringController::index
 * @see app/Http/Controllers/Web/Superadmin/SlaMonitoringController.php:12
 * @route '/superadmin/sla/{type}/{level}'
 */
index.get = (args: { type: string | number, level: string | number } | [type: string | number, level: string | number ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\Superadmin\SlaMonitoringController::index
 * @see app/Http/Controllers/Web/Superadmin/SlaMonitoringController.php:12
 * @route '/superadmin/sla/{type}/{level}'
 */
index.head = (args: { type: string | number, level: string | number } | [type: string | number, level: string | number ], options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\Superadmin\SlaMonitoringController::index
 * @see app/Http/Controllers/Web/Superadmin/SlaMonitoringController.php:12
 * @route '/superadmin/sla/{type}/{level}'
 */
    const indexForm = (args: { type: string | number, level: string | number } | [type: string | number, level: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\Superadmin\SlaMonitoringController::index
 * @see app/Http/Controllers/Web/Superadmin/SlaMonitoringController.php:12
 * @route '/superadmin/sla/{type}/{level}'
 */
        indexForm.get = (args: { type: string | number, level: string | number } | [type: string | number, level: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\Superadmin\SlaMonitoringController::index
 * @see app/Http/Controllers/Web/Superadmin/SlaMonitoringController.php:12
 * @route '/superadmin/sla/{type}/{level}'
 */
        indexForm.head = (args: { type: string | number, level: string | number } | [type: string | number, level: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    index.form = indexForm
const SlaMonitoringController = { index }

export default SlaMonitoringController