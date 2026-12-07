import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
import step011967 from './step'
/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::store
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:998
 * @route '/bidang/sop'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/bidang/sop',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::store
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:998
 * @route '/bidang/sop'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::store
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:998
 * @route '/bidang/sop'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::store
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:998
 * @route '/bidang/sop'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::store
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:998
 * @route '/bidang/sop'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::update
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1049
 * @route '/bidang/sop/{id}/update'
 */
export const update = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: update.url(args, options),
    method: 'post',
})

update.definition = {
    methods: ["post"],
    url: '/bidang/sop/{id}/update',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::update
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1049
 * @route '/bidang/sop/{id}/update'
 */
update.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return update.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::update
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1049
 * @route '/bidang/sop/{id}/update'
 */
update.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: update.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::update
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1049
 * @route '/bidang/sop/{id}/update'
 */
    const updateForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::update
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1049
 * @route '/bidang/sop/{id}/update'
 */
        updateForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, options),
            method: 'post',
        })
    
    update.form = updateForm
/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::step
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1099
 * @route '/bidang/sop/{id}/step'
 */
export const step = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: step.url(args, options),
    method: 'post',
})

step.definition = {
    methods: ["post"],
    url: '/bidang/sop/{id}/step',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::step
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1099
 * @route '/bidang/sop/{id}/step'
 */
step.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return step.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::step
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1099
 * @route '/bidang/sop/{id}/step'
 */
step.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: step.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::step
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1099
 * @route '/bidang/sop/{id}/step'
 */
    const stepForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: step.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::step
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1099
 * @route '/bidang/sop/{id}/step'
 */
        stepForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: step.url(args, options),
            method: 'post',
        })
    
    step.form = stepForm
/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::view
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:971
 * @route '/bidang/sop/{slug}/view'
 */
export const view = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: view.url(args, options),
    method: 'get',
})

view.definition = {
    methods: ["get","head"],
    url: '/bidang/sop/{slug}/view',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::view
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:971
 * @route '/bidang/sop/{slug}/view'
 */
view.url = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { slug: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    slug: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        slug: args.slug,
                }

    return view.definition.url
            .replace('{slug}', parsedArgs.slug.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::view
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:971
 * @route '/bidang/sop/{slug}/view'
 */
view.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: view.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::view
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:971
 * @route '/bidang/sop/{slug}/view'
 */
view.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: view.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::view
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:971
 * @route '/bidang/sop/{slug}/view'
 */
    const viewForm = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: view.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::view
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:971
 * @route '/bidang/sop/{slug}/view'
 */
        viewForm.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: view.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::view
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:971
 * @route '/bidang/sop/{slug}/view'
 */
        viewForm.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: view.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    view.form = viewForm
const sop = {
    store: Object.assign(store, store),
update: Object.assign(update, update),
step: Object.assign(step, step011967),
view: Object.assign(view, view),
}

export default sop