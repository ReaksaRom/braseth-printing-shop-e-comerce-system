import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MenuItem } from 'primeng/api';
import { AppMenuitem } from './app.menuitem';

@Component({
    selector: 'app-menu',
    standalone: true,
    imports: [CommonModule, AppMenuitem, RouterModule],
    template: `<ul class="layout-menu">
        @for (item of model; track item.label) {
            @if (!item.separator) {
                <li app-menuitem [item]="item" [root]="true"></li>
            } @else {
                <li class="menu-separator"></li>
            }
        }
    </ul> `
})
export class AppMenu {
    model: MenuItem[] = [];

    ngOnInit() {
        this.model = [
            {
                label: 'Dashboard',
                items: [
                    { label: 'Overview', icon: 'pi pi-fw pi-home', routerLink: ['/'] },
                    { label: 'Analytics', icon: 'pi pi-fw pi-chart-line', routerLink: ['/analytics'] }
                ]
            },

            {
                label: 'Catalog Management',
                items: [
                    { label: 'Products', icon: 'pi pi-fw pi-box', routerLink: ['/products'] },
                    { label: 'Add Product', icon: 'pi pi-fw pi-plus', routerLink: ['/products/new'] },
                    { label: 'Categories', icon: 'pi pi-fw pi-tags', routerLink: ['/categories'] },
                    { label: 'Inventory', icon: 'pi pi-fw pi-database', routerLink: ['/inventory'] }
                ]
            },

            {
                label: 'Sales',
                items: [
                    { label: 'Orders', icon: 'pi pi-fw pi-shopping-cart', routerLink: ['/orders'] },
                    { label: 'Transactions', icon: 'pi pi-fw pi-credit-card', routerLink: ['/transactions'] },
                    { label: 'Invoices', icon: 'pi pi-fw pi-file', routerLink: ['/invoices'] },
                    { label: 'Shipping', icon: 'pi pi-fw pi-send', routerLink: ['/shipping'] }
                ]
            },

            {
                label: 'Customers',
                items: [
                    { label: 'Customer List', icon: 'pi pi-fw pi-users', routerLink: ['/customers'] },
                    { label: 'Reviews', icon: 'pi pi-fw pi-star', routerLink: ['/reviews'] },
                    { label: 'Support Tickets', icon: 'pi pi-fw pi-comments', routerLink: ['/support'] }
                ]
            },

            {
                label: 'Marketing',
                items: [
                    { label: 'Discounts', icon: 'pi pi-fw pi-percentage', routerLink: ['/discounts'] },
                    { label: 'Coupons', icon: 'pi pi-fw pi-ticket', routerLink: ['/coupons'] },
                    { label: 'Campaigns', icon: 'pi pi-fw pi-megaphone', routerLink: ['/campaigns'] },
                    {
                        label: 'Banner Management',
                        icon: 'pi pi-fw pi-images',
                        routerLink: ['/marketing/banners']
                    },
                    {
                        label: 'Pop-up Ads',
                        icon: 'pi pi-fw pi-window-maximize',
                        routerLink: ['/marketing/popup-ads']
                    }
                ]
            },

            {
                label: 'Finance',
                items: [
                    { label: 'Revenue', icon: 'pi pi-fw pi-dollar', routerLink: ['/revenue'] },
                    { label: 'Payouts', icon: 'pi pi-fw pi-wallet', routerLink: ['/payouts'] },
                    { label: 'Reports', icon: 'pi pi-fw pi-chart-bar', routerLink: ['/reports'] }
                ]
            },

            {
                label: 'System',
                items: [
                    { label: 'Users', icon: 'pi pi-fw pi-user', routerLink: ['/users'] },
                    { label: 'Roles & Permissions', icon: 'pi pi-fw pi-lock', routerLink: ['/roles'] },
                    { label: 'Settings', icon: 'pi pi-fw pi-cog', routerLink: ['/settings'] }
                ]
            },
            {
                label: 'UI Components',
                items: [
                    { label: 'Form Layout', icon: 'pi pi-fw pi-id-card', routerLink: ['/uikit/formlayout'] },
                    { label: 'Input', icon: 'pi pi-fw pi-check-square', routerLink: ['/uikit/input'] },
                    { label: 'Button', icon: 'pi pi-fw pi-mobile', class: 'rotated-icon', routerLink: ['/uikit/button'] },
                    { label: 'Table', icon: 'pi pi-fw pi-table', routerLink: ['/uikit/table'] },
                    { label: 'List', icon: 'pi pi-fw pi-list', routerLink: ['/uikit/list'] },
                    { label: 'Tree', icon: 'pi pi-fw pi-share-alt', routerLink: ['/uikit/tree'] },
                    { label: 'Panel', icon: 'pi pi-fw pi-tablet', routerLink: ['/uikit/panel'] },
                    { label: 'Overlay', icon: 'pi pi-fw pi-clone', routerLink: ['/uikit/overlay'] },
                    { label: 'Media', icon: 'pi pi-fw pi-image', routerLink: ['/uikit/media'] },
                    { label: 'Menu', icon: 'pi pi-fw pi-bars', routerLink: ['/uikit/menu'] },
                    { label: 'Message', icon: 'pi pi-fw pi-comment', routerLink: ['/uikit/message'] },
                    { label: 'File', icon: 'pi pi-fw pi-file', routerLink: ['/uikit/file'] },
                    { label: 'Chart', icon: 'pi pi-fw pi-chart-bar', routerLink: ['/uikit/charts'] },
                    { label: 'Timeline', icon: 'pi pi-fw pi-calendar', routerLink: ['/uikit/timeline'] },
                    { label: 'Misc', icon: 'pi pi-fw pi-circle', routerLink: ['/uikit/misc'] }
                ]
            },
            {
                label: 'Pages',
                icon: 'pi pi-fw pi-briefcase',
                path: '/pages',
                items: [
                    {
                        label: 'Landing',
                        icon: 'pi pi-fw pi-globe',
                        routerLink: ['/landing']
                    },
                    {
                        label: 'Auth',
                        icon: 'pi pi-fw pi-user',
                        path: '/auth',
                        items: [
                            {
                                label: 'Login',
                                icon: 'pi pi-fw pi-sign-in',
                                routerLink: ['/auth/login']
                            },
                            {
                                label: 'Error',
                                icon: 'pi pi-fw pi-times-circle',
                                routerLink: ['/auth/error']
                            },
                            {
                                label: 'Access Denied',
                                icon: 'pi pi-fw pi-lock',
                                routerLink: ['/auth/access']
                            }
                        ]
                    },
                    {
                        label: 'Crud',
                        icon: 'pi pi-fw pi-pencil',
                        routerLink: ['/pages/crud']
                    },
                    {
                        label: 'Not Found',
                        icon: 'pi pi-fw pi-exclamation-circle',
                        routerLink: ['/pages/notfound']
                    },
                    {
                        label: 'Empty',
                        icon: 'pi pi-fw pi-circle-off',
                        routerLink: ['/pages/empty']
                    }
                ]
            },
            {
                label: 'Hierarchy',
                path: '/hierarchy',
                items: [
                    {
                        label: 'Submenu 1',
                        icon: 'pi pi-fw pi-bookmark',
                        path: '/hierarchy/submenu_1',
                        items: [
                            {
                                label: 'Submenu 1.1',
                                icon: 'pi pi-fw pi-bookmark',
                                path: '/hierarchy/submenu_1/submenu_1_1',
                                items: [
                                    { label: 'Submenu 1.1.1', icon: 'pi pi-fw pi-bookmark' },
                                    { label: 'Submenu 1.1.2', icon: 'pi pi-fw pi-bookmark' },
                                    { label: 'Submenu 1.1.3', icon: 'pi pi-fw pi-bookmark' }
                                ]
                            },
                            {
                                label: 'Submenu 1.2',
                                icon: 'pi pi-fw pi-bookmark',
                                path: '/hierarchy/submenu_1/submenu_1_2',
                                items: [{ label: 'Submenu 1.2.1', icon: 'pi pi-fw pi-bookmark' }]
                            }
                        ]
                    },
                    {
                        label: 'Submenu 2',
                        icon: 'pi pi-fw pi-bookmark',
                        path: '/hierarchy/submenu_2',
                        items: [
                            {
                                label: 'Submenu 2.1',
                                icon: 'pi pi-fw pi-bookmark',
                                path: '/hierarchy/submenu_2/submenu_2_1',
                                items: [
                                    { label: 'Submenu 2.1.1', icon: 'pi pi-fw pi-bookmark' },
                                    { label: 'Submenu 2.1.2', icon: 'pi pi-fw pi-bookmark' }
                                ]
                            },
                            {
                                label: 'Submenu 2.2',
                                icon: 'pi pi-fw pi-bookmark',
                                path: '/hierarchy/submenu_2/submenu_2_2',
                                items: [{ label: 'Submenu 2.2.1', icon: 'pi pi-fw pi-bookmark' }]
                            }
                        ]
                    }
                ]
            },
            {
                label: 'Get Started',
                items: [
                    {
                        label: 'Documentation',
                        icon: 'pi pi-fw pi-book',
                        routerLink: ['/documentation']
                    },
                    {
                        label: 'View Source',
                        icon: 'pi pi-fw pi-github',
                        url: 'https://github.com/primefaces/sakai-ng',
                        target: '_blank'
                    }
                ]
            }
        ];
    }
}
