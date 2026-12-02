import { Component } from '@angular/core';
import { RouterLink, RouterOutlet, RouterLinkActive } from '@angular/router';

export interface NavTab {
  name: string;
  route: string;
  baseClass: string;
  activeClass: string;
}
@Component({
  imports: [RouterLink, RouterOutlet, RouterLinkActive],
  selector: 'app-admin-panel',
  styleUrl: './admin-panel.css',
  templateUrl: './admin-panel.html',
})
export class AdminPanel {
  buttonName: NavTab[] = [
    {
      name: 'Packages',
      route: 'packages',
      // Ocean Sky (Customers style)
      baseClass:
        'border-sky-200 text-sky-600 hover:border-sky-300 hover:bg-sky-50/50 focus-visible:ring-sky-200 dark:border-sky-800 dark:text-sky-400 dark:hover:bg-sky-950/60',
      activeClass:
        '!border-sky-600 !bg-sky-600 !text-white dark:!border-sky-400 dark:!bg-sky-400 dark:!text-slate-950',
    },
    {
      name: 'Itinerary-Days',
      route: 'itinerary-days',
      // Sunset Amber (Customers style)
      baseClass:
        'border-amber-200 text-amber-600 hover:border-amber-300 hover:bg-amber-50/50 focus-visible:ring-amber-200 dark:border-amber-800 dark:text-amber-400 dark:hover:bg-amber-950/60',
      activeClass:
        '!border-amber-500 !bg-amber-500 !text-white dark:!border-amber-300 dark:!bg-amber-300 dark:!text-slate-950',
    },
    {
      name: 'Enquiries',
      route: 'enquiry',
      // Sage Emerald (Customers style)
      baseClass:
        'border-emerald-200 text-emerald-600 hover:border-emerald-300 hover:bg-emerald-50/50 focus-visible:ring-emerald-200 dark:border-emerald-800 dark:text-emerald-400 dark:hover:bg-emerald-950/60',
      activeClass:
        '!border-emerald-600 !bg-emerald-600 !text-white dark:!border-emerald-400 dark:!bg-emerald-400 dark:!text-slate-950',
    },
    {
      name: 'Destinations',
      route: 'destinations',
      // Terracotta Coral (Customers style)
      baseClass:
        'border-rose-200 text-rose-600 hover:border-rose-300 hover:bg-rose-50/50 focus-visible:ring-rose-200 dark:border-rose-800 dark:text-rose-400 dark:hover:bg-rose-950/60',
      activeClass:
        '!border-rose-600 !bg-rose-600 !text-white dark:!border-rose-400 dark:!bg-rose-400 dark:!text-slate-950',
    },
    {
      name: 'Customers',
      route: 'customers',
      // Twilight Violet (Customers style)
      baseClass:
        'border-violet-200 text-violet-600 hover:border-violet-300 hover:bg-violet-50/50 focus-visible:ring-violet-200 dark:border-violet-800 dark:text-violet-400 dark:hover:bg-violet-950/60',
      activeClass:
        '!border-violet-600 !bg-violet-600 !text-white dark:!border-violet-400 dark:!bg-violet-400 dark:!text-slate-950',
    },
  ];
}
