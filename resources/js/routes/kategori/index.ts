import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
/**
* @see \App\Http\Controllers\Web\Superadmin\KategoriTiketController::ticket
 * @see app/Http/Controllers/Web/Superadmin/KategoriTiketController.php:15
 * @route '/superadmin/kategori-ticket'
 */
export const ticket = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: ticket.url(options),
    method: 'get',
})

ticket.definition = {
    methods: ["get","head"],
    url: '/superadmin/kategori-ticket',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\Superadmin\KategoriTiketController::ticket
 * @see app/Http/Controllers/Web/Superadmin/KategoriTiketController.php:15
 * @route '/superadmin/kategori-ticket'
 */
ticket.url = (options?: RouteQueryOptions) => {
    return ticket.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Superadmin\KategoriTiketController::ticket
 * @see app/Http/Controllers/Web/Superadmin/KategoriTiketController.php:15
 * @route '/superadmin/kategori-ticket'
 */
ticket.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: ticket.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\Superadmin\KategoriTiketController::ticket
 * @see app/Http/Controllers/Web/Superadmin/KategoriTiketController.php:15
 * @route '/superadmin/kategori-ticket'
 */
ticket.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: ticket.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\Superadmin\KategoriTiketController::ticket
 * @see app/Http/Controllers/Web/Superadmin/KategoriTiketController.php:15
 * @route '/superadmin/kategori-ticket'
 */
    const ticketForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: ticket.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\Superadmin\KategoriTiketController::ticket
 * @see app/Http/Controllers/Web/Superadmin/KategoriTiketController.php:15
 * @route '/superadmin/kategori-ticket'
 */
        ticketForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: ticket.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\Superadmin\KategoriTiketController::ticket
 * @see app/Http/Controllers/Web/Superadmin/KategoriTiketController.php:15
 * @route '/superadmin/kategori-ticket'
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
const kategori = {
    ticket: Object.assign(ticket, ticket),
}

export default kategori