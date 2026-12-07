import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
import history3c919d from './history'
import tickets from './tickets'
/**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::index
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:75
 * @route '/teknisi'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/teknisi',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::index
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:75
 * @route '/teknisi'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::index
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:75
 * @route '/teknisi'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::index
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:75
 * @route '/teknisi'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::index
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:75
 * @route '/teknisi'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::index
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:75
 * @route '/teknisi'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::index
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:75
 * @route '/teknisi'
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
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::history
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:405
 * @route '/teknisi/history-teknisi'
 */
export const history = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: history.url(options),
    method: 'get',
})

history.definition = {
    methods: ["get","head"],
    url: '/teknisi/history-teknisi',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::history
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:405
 * @route '/teknisi/history-teknisi'
 */
history.url = (options?: RouteQueryOptions) => {
    return history.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::history
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:405
 * @route '/teknisi/history-teknisi'
 */
history.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: history.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::history
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:405
 * @route '/teknisi/history-teknisi'
 */
history.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: history.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::history
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:405
 * @route '/teknisi/history-teknisi'
 */
    const historyForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: history.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::history
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:405
 * @route '/teknisi/history-teknisi'
 */
        historyForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: history.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\Teknisi\TeknisiController::history
 * @see app/Http/Controllers/Web/Teknisi/TeknisiController.php:405
 * @route '/teknisi/history-teknisi'
 */
        historyForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: history.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    history.form = historyForm
const teknisi = {
    index: Object.assign(index, index),
history: Object.assign(history, history3c919d),
tickets: Object.assign(tickets, tickets),
}

export default teknisi