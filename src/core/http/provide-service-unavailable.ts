import { EnvironmentProviders, inject, makeEnvironmentProviders, provideEnvironmentInitializer } from "@angular/core";
import { ATOMIC_CLIENT } from "@sinequa/atomic-angular";
import { ServiceUnavailableService } from "./service-unavailable";

/**
 * Client channel of the 503 handling (search, bootstrap): the atomic client does not go through the
 * HttpClient interceptors, so it is listened to the way `provideAtomicNotifications` does.
 */
export function provideServiceUnavailable(): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideEnvironmentInitializer(() => {
      const client = inject(ATOMIC_CLIENT);
      const service = inject(ServiceUnavailableService);
      client.auth.on("requestFailed", ({ endpoint, status }) => {
        if (status === 503) service.report(endpoint);
      });
    })
  ]);
}
