import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\Web\Superadmin\SlaMonitoringController::monitoring
 * @see app/Http/Controllers/Web/Superadmin/SlaMonitoringController.php:12
 * @route '/superadmin/sla/{type}/{level}'
 */
export const monitoring = (args: { type: string | number, level: string | number } | [type: string | number, level: string | number ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: monitoring.url(args, options),
    method: 'get',
})

monitoring.definition = {
    methods: ["get","head"],
    url: '/superadmin/sla/{type}/{level}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\Superadmin\SlaMonitoringController::monitoring
 * @see app/Http/Controllers/Web/Superadmin/SlaMonitoringController.php:12
 * @route '/superadmin/sla/{type}/{level}'
 */
monitoring.url = (args: { type: string | number, level: string | number } | [type: string | number, level: string | number ], options?: RouteQueryOptions) => {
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

    return monitoring.definition.url
            .replace('{type}', parsedArgs.type.toString())
            .replace('{level}', parsedArgs.level.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Superadmin\SlaMonitoringController::monitoring
 * @see app/Http/Controllers/Web/Superadmin/SlaMonitoringController.php:12
 * @route '/superadmin/sla/{type}/{level}'
 */
monitoring.get = (args: { type: string | number, level: string | number } | [type: string | number, level: string | number ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: monitoring.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\Superadmin\SlaMonitoringController::monitoring
 * @see app/Http/Controllers/Web/Superadmin/SlaMonitoringController.php:12
 * @route '/superadmin/sla/{type}/{level}'
 */
monitoring.head = (args: { type: string | number, level: string | number } | [type: string | number, level: string | number ], options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: monitoring.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\Superadmin\SlaMonitoringController::monitoring
 * @see app/Http/Controllers/Web/Superadmin/SlaMonitoringController.php:12
 * @route '/superadmin/sla/{type}/{level}'
 */
    const monitoringForm = (args: { type: string | number, level: string | number } | [type: string | number, level: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: monitoring.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\Superadmin\SlaMonitoringController::monitoring
 * @see app/Http/Controllers/Web/Superadmin/SlaMonitoringController.php:12
 * @route '/superadmin/sla/{type}/{level}'
 */
        monitoringForm.get = (args: { type: string | number, level: string | number } | [type: string | number, level: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: monitoring.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\Superadmin\SlaMonitoringController::monitoring
 * @see app/Http/Controllers/Web/Superadmin/SlaMonitoringController.php:12
 * @route '/superadmin/sla/{type}/{level}'
 */
        monitoringForm.head = (args: { type: string | number, level: string | number } | [type: string | number, level: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: monitoring.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    monitoring.form = monitoringForm
const sla = {
    monitoring: Object.assign(monitoring, monitoring),
}

export default sla