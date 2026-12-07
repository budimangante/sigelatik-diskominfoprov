import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
/**
* @see \App\Http\Controllers\Web\AuthController::post
 * @see app/Http/Controllers/Web/AuthController.php:188
 * @route '/registrasi'
 */
export const post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: post.url(options),
    method: 'post',
})

post.definition = {
    methods: ["post"],
    url: '/registrasi',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Web\AuthController::post
 * @see app/Http/Controllers/Web/AuthController.php:188
 * @route '/registrasi'
 */
post.url = (options?: RouteQueryOptions) => {
    return post.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\AuthController::post
 * @see app/Http/Controllers/Web/AuthController.php:188
 * @route '/registrasi'
 */
post.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: post.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Web\AuthController::post
 * @see app/Http/Controllers/Web/AuthController.php:188
 * @route '/registrasi'
 */
    const postForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: post.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Web\AuthController::post
 * @see app/Http/Controllers/Web/AuthController.php:188
 * @route '/registrasi'
 */
        postForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: post.url(options),
            method: 'post',
        })
    
    post.form = postForm
const registrasi = {
    post: Object.assign(post, post),
}

export default registrasi