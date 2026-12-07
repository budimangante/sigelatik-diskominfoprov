import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
/**
* @see \App\Http\Controllers\Web\Superadmin\PrioritasTiketController::ticket
 * @see app/Http/Controllers/Web/Superadmin/PrioritasTiketController.php:11
 * @route '/superadmin/prioritas-ticket'
 */
export const ticket = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: ticket.url(options),
    method: 'get',
})

ticket.definition = {
    methods: ["get","head"],
    url: '/superadmin/prioritas-ticket',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\Superadmin\PrioritasTiketController::ticket
 * @see app/Http/Controllers/Web/Superadmin/PrioritasTiketController.php:11
 * @route '/superadmin/prioritas-ticket'
 */
ticket.url = (options?: RouteQueryOptions) => {
    return ticket.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Superadmin\PrioritasTiketController::ticket
 * @see app/Http/Controllers/Web/Superadmin/PrioritasTiketController.php:11
 * @route '/superadmin/prioritas-ticket'
 */
ticket.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: ticket.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\Superadmin\PrioritasTiketController::ticket
 * @see app/Http/Controllers/Web/Superadmin/PrioritasTiketController.php:11
 * @route '/superadmin/prioritas-ticket'
 */
ticket.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: ticket.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\Superadmin\PrioritasTiketController::ticket
 * @see app/Http/Controllers/Web/Superadmin/PrioritasTiketController.php:11
 * @route '/superadmin/prioritas-ticket'
 */
    const ticketForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: ticket.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\Superadmin\PrioritasTiketController::ticket
 * @see app/Http/Controllers/Web/Superadmin/PrioritasTiketController.php:11
 * @route '/superadmin/prioritas-ticket'
 */
        ticketForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: ticket.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\Superadmin\PrioritasTiketController::ticket
 * @see app/Http/Controllers/Web/Superadmin/PrioritasTiketController.php:11
 * @route '/superadmin/prioritas-ticket'
 */
        ticketForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: ticket.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    ticket.form = ticketForm
const prioritas = {
    ticket: Object.assign(ticket, ticket),
}

export default prioritas