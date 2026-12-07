import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
import tickets from './tickets'
import kategori627be3 from './kategori'
import service from './service'
import forward427126 from './forward'
import sopF746df from './sop'
import triage911c30 from './triage'
/**
* @see \App\Http\Controllers\Web\Superadmin\SuperAdminController::store
 * @see app/Http/Controllers/Web/Superadmin/SuperAdminController.php:96
 * @route '/superadmin/bidang'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/superadmin/bidang',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Web\Superadmin\SuperAdminController::store
 * @see app/Http/Controllers/Web/Superadmin/SuperAdminController.php:96
 * @route '/superadmin/bidang'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Superadmin\SuperAdminController::store
 * @see app/Http/Controllers/Web/Superadmin/SuperAdminController.php:96
 * @route '/superadmin/bidang'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Web\Superadmin\SuperAdminController::store
 * @see app/Http/Controllers/Web/Superadmin/SuperAdminController.php:96
 * @route '/superadmin/bidang'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Superadmin\SuperAdminController::store
 * @see app/Http/Controllers/Web/Superadmin/SuperAdminController.php:96
 * @route '/superadmin/bidang'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Web\Superadmin\SuperAdminController::update
 * @see app/Http/Controllers/Web/Superadmin/SuperAdminController.php:115
 * @route '/superadmin/bidang/{bidang}'
 */
export const update = (args: { bidang: string | number | { id: string | number } } | [bidang: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/superadmin/bidang/{bidang}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Web\Superadmin\SuperAdminController::update
 * @see app/Http/Controllers/Web/Superadmin/SuperAdminController.php:115
 * @route '/superadmin/bidang/{bidang}'
 */
update.url = (args: { bidang: string | number | { id: string | number } } | [bidang: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { bidang: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { bidang: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    bidang: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        bidang: typeof args.bidang === 'object'
                ? args.bidang.id
                : args.bidang,
                }

    return update.definition.url
            .replace('{bidang}', parsedArgs.bidang.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Superadmin\SuperAdminController::update
 * @see app/Http/Controllers/Web/Superadmin/SuperAdminController.php:115
 * @route '/superadmin/bidang/{bidang}'
 */
update.put = (args: { bidang: string | number | { id: string | number } } | [bidang: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Web\Superadmin\SuperAdminController::update
 * @see app/Http/Controllers/Web/Superadmin/SuperAdminController.php:115
 * @route '/superadmin/bidang/{bidang}'
 */
    const updateForm = (args: { bidang: string | number | { id: string | number } } | [bidang: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Superadmin\SuperAdminController::update
 * @see app/Http/Controllers/Web/Superadmin/SuperAdminController.php:115
 * @route '/superadmin/bidang/{bidang}'
 */
        updateForm.put = (args: { bidang: string | number | { id: string | number } } | [bidang: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    update.form = updateForm
/**
* @see \App\Http\Controllers\Web\Superadmin\SuperAdminController::destroy
 * @see app/Http/Controllers/Web/Superadmin/SuperAdminController.php:133
 * @route '/superadmin/bidang/{bidang}'
 */
export const destroy = (args: { bidang: string | number | { id: string | number } } | [bidang: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/superadmin/bidang/{bidang}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Web\Superadmin\SuperAdminController::destroy
 * @see app/Http/Controllers/Web/Superadmin/SuperAdminController.php:133
 * @route '/superadmin/bidang/{bidang}'
 */
destroy.url = (args: { bidang: string | number | { id: string | number } } | [bidang: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { bidang: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { bidang: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    bidang: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        bidang: typeof args.bidang === 'object'
                ? args.bidang.id
                : args.bidang,
                }

    return destroy.definition.url
            .replace('{bidang}', parsedArgs.bidang.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Superadmin\SuperAdminController::destroy
 * @see app/Http/Controllers/Web/Superadmin/SuperAdminController.php:133
 * @route '/superadmin/bidang/{bidang}'
 */
destroy.delete = (args: { bidang: string | number | { id: string | number } } | [bidang: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Web\Superadmin\SuperAdminController::destroy
 * @see app/Http/Controllers/Web/Superadmin/SuperAdminController.php:133
 * @route '/superadmin/bidang/{bidang}'
 */
    const destroyForm = (args: { bidang: string | number | { id: string | number } } | [bidang: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\Superadmin\SuperAdminController::destroy
 * @see app/Http/Controllers/Web/Superadmin/SuperAdminController.php:133
 * @route '/superadmin/bidang/{bidang}'
 */
        destroyForm.delete = (args: { bidang: string | number | { id: string | number } } | [bidang: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::index
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:96
 * @route '/bidang'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/bidang',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::index
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:96
 * @route '/bidang'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::index
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:96
 * @route '/bidang'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::index
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:96
 * @route '/bidang'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::index
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:96
 * @route '/bidang'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::index
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:96
 * @route '/bidang'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::index
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:96
 * @route '/bidang'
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
* @see \App\Http\Controllers\Web\Bidang\BidangController::kategori
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:768
 * @route '/bidang/kategori'
 */
export const kategori = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: kategori.url(options),
    method: 'get',
})

kategori.definition = {
    methods: ["get","head"],
    url: '/bidang/kategori',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::kategori
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:768
 * @route '/bidang/kategori'
 */
kategori.url = (options?: RouteQueryOptions) => {
    return kategori.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::kategori
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:768
 * @route '/bidang/kategori'
 */
kategori.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: kategori.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::kategori
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:768
 * @route '/bidang/kategori'
 */
kategori.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: kategori.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::kategori
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:768
 * @route '/bidang/kategori'
 */
    const kategoriForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: kategori.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::kategori
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:768
 * @route '/bidang/kategori'
 */
        kategoriForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: kategori.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::kategori
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:768
 * @route '/bidang/kategori'
 */
        kategoriForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: kategori.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    kategori.form = kategoriForm
/**
* @see \App\Http\Controllers\Web\Bidang\ForwardController::forward
 * @see app/Http/Controllers/Web/Bidang/ForwardController.php:20
 * @route '/bidang/forward'
 */
export const forward = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: forward.url(options),
    method: 'get',
})

forward.definition = {
    methods: ["get","head"],
    url: '/bidang/forward',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\Bidang\ForwardController::forward
 * @see app/Http/Controllers/Web/Bidang/ForwardController.php:20
 * @route '/bidang/forward'
 */
forward.url = (options?: RouteQueryOptions) => {
    return forward.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Bidang\ForwardController::forward
 * @see app/Http/Controllers/Web/Bidang/ForwardController.php:20
 * @route '/bidang/forward'
 */
forward.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: forward.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\Bidang\ForwardController::forward
 * @see app/Http/Controllers/Web/Bidang/ForwardController.php:20
 * @route '/bidang/forward'
 */
forward.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: forward.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\Bidang\ForwardController::forward
 * @see app/Http/Controllers/Web/Bidang/ForwardController.php:20
 * @route '/bidang/forward'
 */
    const forwardForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: forward.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\Bidang\ForwardController::forward
 * @see app/Http/Controllers/Web/Bidang/ForwardController.php:20
 * @route '/bidang/forward'
 */
        forwardForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: forward.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\Bidang\ForwardController::forward
 * @see app/Http/Controllers/Web/Bidang/ForwardController.php:20
 * @route '/bidang/forward'
 */
        forwardForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: forward.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    forward.form = forwardForm
/**
* @see \App\Http\Controllers\Web\Bidang\ForwardController::history
 * @see app/Http/Controllers/Web/Bidang/ForwardController.php:164
 * @route '/bidang/history'
 */
export const history = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: history.url(options),
    method: 'get',
})

history.definition = {
    methods: ["get","head"],
    url: '/bidang/history',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\Bidang\ForwardController::history
 * @see app/Http/Controllers/Web/Bidang/ForwardController.php:164
 * @route '/bidang/history'
 */
history.url = (options?: RouteQueryOptions) => {
    return history.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Bidang\ForwardController::history
 * @see app/Http/Controllers/Web/Bidang/ForwardController.php:164
 * @route '/bidang/history'
 */
history.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: history.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\Bidang\ForwardController::history
 * @see app/Http/Controllers/Web/Bidang/ForwardController.php:164
 * @route '/bidang/history'
 */
history.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: history.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\Bidang\ForwardController::history
 * @see app/Http/Controllers/Web/Bidang/ForwardController.php:164
 * @route '/bidang/history'
 */
    const historyForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: history.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\Bidang\ForwardController::history
 * @see app/Http/Controllers/Web/Bidang/ForwardController.php:164
 * @route '/bidang/history'
 */
        historyForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: history.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\Bidang\ForwardController::history
 * @see app/Http/Controllers/Web/Bidang/ForwardController.php:164
 * @route '/bidang/history'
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
/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::sop
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:960
 * @route '/bidang/sop'
 */
export const sop = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: sop.url(options),
    method: 'get',
})

sop.definition = {
    methods: ["get","head"],
    url: '/bidang/sop',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::sop
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:960
 * @route '/bidang/sop'
 */
sop.url = (options?: RouteQueryOptions) => {
    return sop.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::sop
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:960
 * @route '/bidang/sop'
 */
sop.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: sop.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::sop
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:960
 * @route '/bidang/sop'
 */
sop.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: sop.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::sop
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:960
 * @route '/bidang/sop'
 */
    const sopForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: sop.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::sop
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:960
 * @route '/bidang/sop'
 */
        sopForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: sop.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::sop
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:960
 * @route '/bidang/sop'
 */
        sopForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: sop.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    sop.form = sopForm
/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::triage
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:345
 * @route '/bidang/triage'
 */
export const triage = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: triage.url(options),
    method: 'get',
})

triage.definition = {
    methods: ["get","head"],
    url: '/bidang/triage',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::triage
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:345
 * @route '/bidang/triage'
 */
triage.url = (options?: RouteQueryOptions) => {
    return triage.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::triage
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:345
 * @route '/bidang/triage'
 */
triage.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: triage.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\Bidang\BidangController::triage
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:345
 * @route '/bidang/triage'
 */
triage.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: triage.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::triage
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:345
 * @route '/bidang/triage'
 */
    const triageForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: triage.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::triage
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:345
 * @route '/bidang/triage'
 */
        triageForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: triage.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\Bidang\BidangController::triage
 * @see app/Http/Controllers/Web/Bidang/BidangController.php:345
 * @route '/bidang/triage'
 */
        triageForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: triage.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    triage.form = triageForm
const bidang = {
    store: Object.assign(store, store),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
index: Object.assign(index, index),
tickets: Object.assign(tickets, tickets),
kategori: Object.assign(kategori, kategori627be3),
service: Object.assign(service, service),
forward: Object.assign(forward, forward427126),
history: Object.assign(history, history),
sop: Object.assign(sop, sopF746df),
triage: Object.assign(triage, triage911c30),
}

export default bidang