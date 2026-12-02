<?php

namespace App\Http\Responses;

use App\Events\UserAuthNotification;
use Illuminate\Http\JsonResponse;
use Laravel\Fortify\Contracts\TwoFactorLoginResponse as TwoFactorLoginResponseContract;
use Symfony\Component\HttpFoundation\Response;

class TwoFactorLoginResponse implements TwoFactorLoginResponseContract
{
    public function toResponse($request): Response
    {
        $user = $request->user();

        if ($user) {
            $user->update([
                'last_login_at' => now(),
            ]);

            broadcast(new UserAuthNotification(
                'success',
                "{$user->name} berhasil masuk ke sistem.",
                $user->name
            ));

            session()->flash(
                'welcome',
                "Selamat datang kembali, {$user->name}!"
            );
        }

        $redirectUrl = redirect()->intended(route('beranda'))->getTargetUrl();

        if ($request->wantsJson()) {
            return new JsonResponse([
                'success' => true,
                'two_factor' => false,
                'redirect' => $redirectUrl,
            ]);
        }

        return redirect()->to($redirectUrl);
    }
}
