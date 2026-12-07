import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
import ticket9a100b from './ticket'
/**
* @see \App\Http\Controllers\Web\Superadmin\DaftarTiketController::ticket
 * @see app/Http/Controllers/Web/Superadmin/DaftarTiketController.php:22
 * @route '/superadmin/daftar-ticket'
 */
export const ticket = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: ticket.url(options),
    method: 'get',
})

ticket.definition = {
    methods: ["get","head"],
    url: '/superadmin/daftar-ticket',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\Superadmin\DaftarTiketController::ticket
 * @see app/Http/Controllers/Web/Superadmin/DaftarTiketController.php:22
 * @route '/superadmin/daftar-ticket'
 */
ticket.url = (options?: RouteQueryOptions) => {
    return ticket.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Superadmin\DaftarTiketController::ticket
 * @see app/Http/Controllers/Web/Superadmin/DaftarTiketController.php:22
 * @route '/superadmin/daftar-ticket'
 */
ticket.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: ticket.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\Superadmin\DaftarTiketController::ticket
 * @see app/Http/Controllers/Web/Superadmin/DaftarTiketController.php:22
 * @route '/superadmin/daftar-ticket'
 */
ticket.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: ticket.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\Superadmin\DaftarTiketController::ticket
 * @see app/Http/Controllers/Web/Superadmin/DaftarTiketController.php:22
 * @route '/superadmin/daftar-ticket'
 */
    const ticketForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: ticket.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\Superadmin\DaftarTiketController::ticket
 * @see app/Http/Controllers/Web/Superadmin/DaftarTiketController.php:22
 * @route '/superadmin/daftar-ticket'
 */
        ticketForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: ticket.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\Superadmin\DaftarTiketController::ticket
 * @see app/Http/Controllers/Web/Superadmin/DaftarTiketController.php:22
 * @route '/superadmin/daftar-ticket'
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
const daftar = {
    ticket: Object.assign(ticket, ticket9a100b),
}

export default daftar