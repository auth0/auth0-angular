import { Injectable } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  RouterStateSnapshot,
  Route,
  UrlSegment,
} from '@angular/router';
import { Observable, of } from 'rxjs';
import { take, switchMap, map } from 'rxjs/operators';
import { AuthService } from './auth.service';

/**
 * Protects routes so they can only be reached when the user is authenticated.
 * `canActivate` and `canActivateChild` send an unauthenticated user to log in,
 * and return them to the requested URL afterwards. `canLoad` only checks the
 * current state.
 *
 * @example
 * ```ts
 * const routes: Routes = [
 *   { path: 'profile', component: ProfileComponent, canActivate: [AuthGuard] },
 * ];
 * ```
 *
 * @category Route Protection
 */
@Injectable({
  providedIn: 'root',
})
export class AuthGuard {
  constructor(private auth: AuthService) {}

  /**
   * Checks whether the user is authenticated before a lazy-loaded route is
   * loaded. Does not start a login, it only emits the current state.
   *
   * @param route The route that is about to be loaded
   * @param segments The URL segments of the route
   * @returns An Observable that emits `true` if the user is authenticated
   */
  canLoad(route: Route, segments: UrlSegment[]): Observable<boolean> {
    return this.auth.isAuthenticated$.pipe(take(1));
  }

  /**
   * Checks whether the route can be activated. If the user is not
   * authenticated, redirects to log in and returns to the requested URL afterwards.
   *
   * @param next The route that is about to be activated
   * @param state The router state, whose URL is used as the return target
   * @returns An Observable that emits `true` if the user is authenticated
   */
  canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean> {
    return this.redirectIfUnauthenticated(state);
  }

  /**
   * Checks whether the child routes of a route can be activated. If the user is
   * not authenticated, redirects to log in and returns to the requested URL afterwards.
   *
   * @param childRoute The child route that is about to be activated
   * @param state The router state, whose URL is used as the return target
   * @returns An Observable that emits `true` if the user is authenticated
   */
  canActivateChild(
    childRoute: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean> {
    return this.redirectIfUnauthenticated(state);
  }

  private redirectIfUnauthenticated(
    state: RouterStateSnapshot
  ): Observable<boolean> {
    return this.auth.isAuthenticated$.pipe(
      switchMap((loggedIn) => {
        if (!loggedIn) {
          return this.auth
            .loginWithRedirect({
              appState: { target: state.url },
            })
            .pipe(map(() => false));
        }
        return of(true);
      })
    );
  }
}
