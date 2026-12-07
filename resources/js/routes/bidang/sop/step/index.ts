import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::update
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1114
 * @route '/bidang/sop/step/{stepId}/update'
 */
export const update = (args: { stepId: string | number } | [stepId: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: update.url(args, options),
    method: 'post',
})

update.definition = {
    methods: ["post"],
    url: '/bidang/sop/step/{stepId}/update',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::update
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1114
 * @route '/bidang/sop/step/{stepId}/update'
 */
update.url = (args: { stepId: string | number } | [stepId: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { stepId: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    stepId: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        stepId: args.stepId,
                }

    return update.definition.url
            .replace('{stepId}', parsedArgs.stepId.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::update
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1114
 * @route '/bidang/sop/step/{stepId}/update'
 */
update.post = (args: { stepId: string | number } | [stepId: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: update.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::update
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1114
 * @route '/bidang/sop/step/{stepId}/update'
 */
    const updateForm = (args: { stepId: string | number } | [stepId: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::update
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1114
 * @route '/bidang/sop/step/{stepId}/update'
 */
        updateForm.post = (args: { stepId: string | number } | [stepId: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, options),
            method: 'post',
        })
    
    update.form = updateForm
/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::destroy
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1123
 * @route '/bidang/sop/step/{stepId}'
 */
export const destroy = (args: { stepId: string | number } | [stepId: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/bidang/sop/step/{stepId}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::destroy
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1123
 * @route '/bidang/sop/step/{stepId}'
 */
destroy.url = (args: { stepId: string | number } | [stepId: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { stepId: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    stepId: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        stepId: args.stepId,
                }

    return destroy.definition.url
            .replace('{stepId}', parsedArgs.stepId.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::destroy
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1123
 * @route '/bidang/sop/step/{stepId}'
 */
destroy.delete = (args: { stepId: string | number } | [stepId: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::destroy
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1123
 * @route '/bidang/sop/step/{stepId}'
 */
    const destroyForm = (args: { stepId: string | number } | [stepId: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::destroy
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:1123
 * @route '/bidang/sop/step/{stepId}'
 */
        destroyForm.delete = (args: { stepId: string | number } | [stepId: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const step = {
    update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
}

export default step