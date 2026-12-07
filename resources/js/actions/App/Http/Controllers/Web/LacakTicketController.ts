import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Web\LacakTicketController::track
 * @see app/Http/Controllers/Web/LacakTicketController.php:10
 * @route '/lacak-tiket'
 */
export const track = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: track.url(options),
    method: 'get',
})

track.definition = {
    methods: ["get","post","head"],
    url: '/lacak-tiket',
} satisfies RouteDefinition<["get","post","head"]>

/**
* @see \App\Http\Controllers\Web\LacakTicketController::track
 * @see app/Http/Controllers/Web/LacakTicketController.php:10
 * @route '/lacak-tiket'
 */
track.url = (options?: RouteQueryOptions) => {
    return track.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\LacakTicketController::track
 * @see app/Http/Controllers/Web/LacakTicketController.php:10
 * @route '/lacak-tiket'
 */
track.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: track.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\LacakTicketController::track
 * @see app/Http/Controllers/Web/LacakTicketController.php:10
 * @route '/lacak-tiket'
 */
track.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: track.url(options),
    method: 'post',
})
/**
* @see \App\Http\Controllers\Web\LacakTicketController::track
 * @see app/Http/Controllers/Web/LacakTicketController.php:10
 * @route '/lacak-tiket'
 */
track.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: track.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\LacakTicketController::track
 * @see app/Http/Controllers/Web/LacakTicketController.php:10
 * @route '/lacak-tiket'
 */
    const trackForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: track.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\LacakTicketController::track
 * @see app/Http/Controllers/Web/LacakTicketController.php:10
 * @route '/lacak-tiket'
 */
        trackForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: track.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\LacakTicketController::track
 * @see app/Http/Controllers/Web/LacakTicketController.php:10
 * @route '/lacak-tiket'
 */
        trackForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: track.url(options),
            method: 'post',
        })
            /**
* @see \App\Http\Controllers\Web\LacakTicketController::track
 * @see app/Http/Controllers/Web/LacakTicketController.php:10
 * @route '/lacak-tiket'
 */
        trackForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: track.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    track.form = trackForm
const LacakTicketController = { track }

export default LacakTicketController