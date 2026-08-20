import { Component } from "@angular/core";
import { cn } from "@sinequa/galactik";

@Component({
  selector: "card-skeleton, cardskeleton, CardSkeleton",
  standalone: true,
  template: `
    <div class="flex items-center gap-2">
      <!-- Icon -->
      <span class="size-10"></span>

      <div class="flex grow flex-col gap-2">
        <!-- Title -->
        <span class="h-5 w-[60%]"></span>
        <!-- Metadata -->
        <div class="flex gap-2">
          <span class="h-4 w-[10%]"></span>
          <span class="h-4 w-[20%]"></span>
          <span class="h-4 w-[10%]"></span>
        </div>
      </div>
    </div>

    <!-- Content -->
    <div class="flex grow flex-col gap-3">
      <div class="flex flex-col gap-2">
        <span class="h-4 w-[90%]"></span>
        <span class="h-4 w-[40%]"></span>
      </div>

      <div class="flex gap-2">
        <span class="h-4 w-[100px]"></span>
        <span class="h-4 w-[150px]"></span>
        <span class="h-4 w-[80px]"></span>
      </div>
    </div>
  `,
  host: {
    // `bg-muted-foreground/50` resolved to nothing outside the agent route, so the bars were invisible
    // and the loading state showed as blank space. A galactik token instead.
    "[class]":
      'cn("flex flex-col p-(--spacing-2xs) gap-(--spacing-xs) pointer-events-none", "[&_span]:bg-(--bg-neutral-base) [&_span]:animate-pulse [&_span]:rounded-full")'
  }
})
export class CardSkeleton {
  cn = cn;
}
