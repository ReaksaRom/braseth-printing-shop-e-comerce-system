import { Component, OnInit, ViewChild, ElementRef, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { TooltipModule } from 'primeng/tooltip';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';

export interface SheetTab {
    id: string;
    name: string;
    color?: string;
    isEditing?: boolean;
}

@Component({
    selector: 'app-sheet-tabs',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        InputTextModule,
        TooltipModule,
        ConfirmDialogModule,
        ToastModule
    ],
    providers: [ConfirmationService, MessageService],
    styles: [`
        :host {
            --tab-height: 30px;
            --tab-bg: #f0f0f0;
            --tab-active-bg: #ffffff;
            --tab-border: #c0c0c0;
            --tab-text: #3c3c3c;
            --tab-active-text: #1a6b3a;
            --tab-hover-bg: #e0e0e0;
            --tab-bar-bg: #e8e8e8;
            --tab-accent: #1a6b3a;
            --tab-new-btn: #5a5a5a;
            display: block;
        }

        /* ── Container ── */
        .sheet-tabs-container {
            display: flex;
            flex-direction: column;
            height: 100%;
            background: #ffffff;
            font-family: 'Calibri', 'Segoe UI', sans-serif;
            font-size: 13px;
            border: 1px solid #bfbfbf;
            border-radius: 2px;
            overflow: hidden;
        }

        /* ── Spreadsheet grid area ── */
        .sheet-content {
            flex: 1;
            overflow: auto;
            background: #ffffff;
        }

        /* Column header row */
        .col-header-row {
            display: flex;
            position: sticky;
            top: 0;
            z-index: 10;
            background: #f2f2f2;
            border-bottom: 1px solid #d0d0d0;
        }

        .row-num-cell {
            min-width: 50px;
            height: 20px;
            border-right: 1px solid #d0d0d0;
            background: #f2f2f2;
        }

        .col-header {
            min-width: 96px;
            height: 20px;
            line-height: 20px;
            text-align: center;
            border-right: 1px solid #d0d0d0;
            font-size: 11px;
            color: #595959;
            font-family: 'Calibri', 'Segoe UI', sans-serif;
            user-select: none;
            cursor: default;
        }

        .col-header:hover {
            background: #dce6f1;
        }

        /* Data rows */
        .grid-row {
            display: flex;
            border-bottom: 1px solid #e8e8e8;
        }

        .grid-row:hover {
            background: #f7f7f7;
        }

        .row-number {
            min-width: 50px;
            height: 20px;
            line-height: 20px;
            text-align: center;
            font-size: 11px;
            color: #595959;
            border-right: 1px solid #d0d0d0;
            background: #f2f2f2;
            cursor: default;
            user-select: none;
            flex-shrink: 0;
        }

        .grid-cell {
            min-width: 96px;
            height: 20px;
            border-right: 1px solid #e8e8e8;
            padding: 0 3px;
            cursor: cell;
            flex-shrink: 0;
        }

        .grid-cell:hover {
            outline: 2px solid #1a6b3a;
            outline-offset: -1px;
        }

        .grid-cell.selected {
            background: #dce6f1;
            outline: 2px solid #2196f3;
            outline-offset: -1px;
        }

        /* ── Tab bar ── */
        .tab-bar {
            height: 30px;
            background: var(--tab-bar-bg);
            border-top: 1px solid var(--tab-border);
            display: flex;
            align-items: flex-end;
            padding-left: 2px;
            gap: 0;
            overflow-x: auto;
            overflow-y: hidden;
            scrollbar-width: thin;
            scrollbar-color: #c0c0c0 transparent;
            flex-shrink: 0;
        }

        .tab-bar::-webkit-scrollbar {
            height: 4px;
        }

        .tab-bar::-webkit-scrollbar-track {
            background: transparent;
        }

        .tab-bar::-webkit-scrollbar-thumb {
            background: #c0c0c0;
            border-radius: 2px;
        }

        /* ── Individual tab ── */
        .sheet-tab {
            display: flex;
            align-items: center;
            height: 26px;
            padding: 0 8px 0 10px;
            min-width: 80px;
            max-width: 160px;
            background: var(--tab-bg);
            border: 1px solid var(--tab-border);
            border-bottom: none;
            border-radius: 3px 3px 0 0;
            margin-right: 2px;
            cursor: pointer;
            user-select: none;
            position: relative;
            flex-shrink: 0;
            transition: background 0.1s;
        }

        .sheet-tab:hover:not(.active) {
            background: var(--tab-hover-bg);
        }

        .sheet-tab.active {
            background: var(--tab-active-bg);
            border-top: 2px solid var(--tab-accent);
            height: 28px;
            z-index: 2;
        }

        .sheet-tab.dragging {
            opacity: 0.5;
        }

        .sheet-tab.drag-over {
            border-left: 2px solid var(--tab-accent);
        }

        /* Tab color indicator */
        .tab-color-strip {
            position: absolute;
            bottom: 0;
            left: 0;
            right: 0;
            height: 3px;
            border-radius: 0 0 2px 2px;
        }

        /* Tab name */
        .tab-name {
            flex: 1;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            font-size: 12px;
            color: var(--tab-text);
            line-height: 1;
        }

        .sheet-tab.active .tab-name {
            color: var(--tab-active-text);
            font-weight: 600;
        }

        /* Tab name input (edit mode) */
        .tab-name-input {
            flex: 1;
            border: none !important;
            outline: 1px solid #2196f3 !important;
            padding: 1px 2px !important;
            font-size: 12px !important;
            font-family: 'Calibri', 'Segoe UI', sans-serif !important;
            color: var(--tab-text) !important;
            background: #fff !important;
            min-width: 60px !important;
            max-width: 140px !important;
            height: 18px !important;
            border-radius: 1px !important;
            box-shadow: none !important;
        }

        /* Tab close button */
        .tab-close {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 16px;
            height: 16px;
            border-radius: 50%;
            margin-left: 4px;
            flex-shrink: 0;
            opacity: 0;
            transition: opacity 0.15s, background 0.15s;
            font-size: 10px;
            color: #666;
        }

        .sheet-tab:hover .tab-close,
        .sheet-tab.active .tab-close {
            opacity: 1;
        }

        .tab-close:hover {
            background: rgba(0, 0, 0, 0.15);
            color: #c00;
        }

        /* ── New tab button ── */
        .tab-new-btn {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 26px;
            height: 26px;
            border-radius: 3px 3px 0 0;
            background: transparent;
            border: none;
            cursor: pointer;
            color: var(--tab-new-btn);
            font-size: 16px;
            flex-shrink: 0;
            transition: background 0.15s;
            align-self: flex-end;
        }

        .tab-new-btn:hover {
            background: var(--tab-hover-bg);
            color: var(--tab-accent);
        }

        /* ── Context menu ── */
        .context-menu {
            position: fixed;
            background: #fff;
            border: 1px solid #bfbfbf;
            border-radius: 2px;
            box-shadow: 2px 4px 12px rgba(0,0,0,0.18);
            z-index: 9999;
            min-width: 180px;
            padding: 4px 0;
            font-family: 'Calibri', 'Segoe UI', sans-serif;
            font-size: 13px;
        }

        .ctx-item {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 6px 16px;
            cursor: pointer;
            color: #1f1f1f;
            transition: background 0.1s;
        }

        .ctx-item:hover {
            background: #dce6f1;
        }

        .ctx-item.danger {
            color: #c00;
        }

        .ctx-item.danger:hover {
            background: #ffe6e6;
        }

        .ctx-separator {
            border: none;
            border-top: 1px solid #e0e0e0;
            margin: 4px 0;
        }

        .ctx-icon {
            width: 14px;
            text-align: center;
            font-size: 12px;
        }

        .ctx-label {
            flex: 1;
        }

        /* ── Status bar ── */
        .status-bar {
            height: 22px;
            background: var(--tab-accent);
            display: flex;
            align-items: center;
            padding: 0 12px;
            gap: 24px;
            flex-shrink: 0;
        }

        .status-item {
            font-size: 11px;
            color: rgba(255,255,255,0.9);
            font-family: 'Calibri', 'Segoe UI', sans-serif;
        }

        /* Color picker row */
        .color-row {
            display: flex;
            gap: 4px;
            padding: 6px 16px;
            align-items: center;
        }

        .color-dot {
            width: 14px;
            height: 14px;
            border-radius: 50%;
            cursor: pointer;
            border: 1px solid rgba(0,0,0,0.2);
            transition: transform 0.1s;
        }

        .color-dot:hover {
            transform: scale(1.3);
        }

        .color-dot.no-color {
            background: repeating-linear-gradient(
                45deg,
                #ccc,
                #ccc 2px,
                #fff 2px,
                #fff 4px
            );
        }

        .tab-scroll-btn {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 20px;
            height: 26px;
            background: transparent;
            border: none;
            cursor: pointer;
            color: #666;
            font-size: 10px;
            flex-shrink: 0;
            align-self: flex-end;
        }

        .tab-scroll-btn:hover {
            color: var(--tab-accent);
        }
    `],
    template: `
        <p-toast></p-toast>
        <p-confirmDialog></p-confirmDialog>

        <!-- Context menu -->
        <div *ngIf="contextMenu.visible"
             class="context-menu"
             [style.top.px]="contextMenu.y"
             [style.left.px]="contextMenu.x"
             (mouseleave)="closeContextMenu()">

            <div class="ctx-item" (click)="startRename(contextMenu.tab!)">
                <span class="ctx-icon">✏️</span>
                <span class="ctx-label">Rename</span>
            </div>

            <div class="ctx-item" (click)="duplicateTab(contextMenu.tab!)">
                <span class="ctx-icon">📋</span>
                <span class="ctx-label">Duplicate</span>
            </div>

            <div class="ctx-item" (click)="insertTabBefore(contextMenu.tab!)">
                <span class="ctx-icon">⬅️</span>
                <span class="ctx-label">Insert Before</span>
            </div>

            <div class="ctx-item" (click)="insertTabAfter(contextMenu.tab!)">
                <span class="ctx-icon">➡️</span>
                <span class="ctx-label">Insert After</span>
            </div>

            <hr class="ctx-separator">

            <div class="color-row">
                <span style="font-size:11px;color:#666;margin-right:4px;">Tab color:</span>
                <div class="color-dot no-color"
                     title="None"
                     (click)="setTabColor(contextMenu.tab!, null)"></div>
                <div *ngFor="let c of tabColors"
                     class="color-dot"
                     [style.background]="c"
                     [title]="c"
                     (click)="setTabColor(contextMenu.tab!, c)"></div>
            </div>

            <hr class="ctx-separator">

            <div class="ctx-item danger"
                 [class.disabled]="tabs.length <= 1"
                 (click)="confirmDelete(contextMenu.tab!)">
                <span class="ctx-icon">🗑️</span>
                <span class="ctx-label">Delete Sheet</span>
            </div>
        </div>

        <!-- Main container -->
        <div class="sheet-tabs-container" (click)="closeContextMenu()">

            <!-- Spreadsheet content area -->
            <div class="sheet-content">
                <!-- Column headers -->
                <div class="col-header-row">
                    <div class="row-num-cell"></div>
                    <div class="col-header" *ngFor="let col of columns">{{ col }}</div>
                </div>

                <!-- Data rows -->
                <div class="grid-row" *ngFor="let row of rows">
                    <div class="row-number">{{ row }}</div>
                    <div class="grid-cell"
                         *ngFor="let col of columns"
                         [class.selected]="selectedCell === row + '-' + col"
                         (click)="selectCell(row, col)">
                    </div>
                </div>
            </div>

            <!-- Tab bar -->
            <div class="tab-bar" #tabBar>
                <!-- Scroll left -->
                <button class="tab-scroll-btn" (click)="scrollTabs(-100)">◀</button>

                <!-- Tabs -->
                <div *ngFor="let tab of tabs; let i = index"
                     class="sheet-tab"
                     [class.active]="tab.id === activeTabId"
                     [class.dragging]="dragTabId === tab.id"
                     [class.drag-over]="dragOverTabId === tab.id"
                     (click)="selectTab(tab)"
                     (dblclick)="startRename(tab)"
                     (contextmenu)="openContextMenu($event, tab)"
                     draggable="true"
                     (dragstart)="onDragStart($event, tab)"
                     (dragover)="onDragOver($event, tab)"
                     (dragleave)="onDragLeave()"
                     (drop)="onDrop($event, tab)"
                     (dragend)="onDragEnd()">

                    <!-- Color strip -->
                    <div *ngIf="tab.color"
                         class="tab-color-strip"
                         [style.background]="tab.color"></div>

                    <!-- Name or input -->
                    <span *ngIf="!tab.isEditing" class="tab-name">{{ tab.name }}</span>
                    <input *ngIf="tab.isEditing"
                           #renameInput
                           class="tab-name-input p-inputtext"
                           [(ngModel)]="editingName"
                           (keydown.enter)="finishRename(tab)"
                           (keydown.escape)="cancelRename(tab)"
                           (blur)="finishRename(tab)"
                           (click)="$event.stopPropagation()"
                    />

                    <!-- Close button -->
                    <span *ngIf="!tab.isEditing && tabs.length > 1"
                          class="tab-close"
                          (click)="confirmDelete(tab); $event.stopPropagation()"
                          pTooltip="Delete sheet"
                          tooltipPosition="top">✕</span>
                </div>

                <!-- New tab button -->
                <button class="tab-new-btn"
                        (click)="addTab()"
                        pTooltip="New sheet"
                        tooltipPosition="top">+</button>

                <!-- Scroll right -->
                <button class="tab-scroll-btn" (click)="scrollTabs(100)">▶</button>
            </div>

            <!-- Status bar -->
            <div class="status-bar">
                <span class="status-item">Sheet: <strong>{{ activeTab?.name }}</strong></span>
                <span class="status-item">{{ tabs.length }} sheet(s)</span>
                <span class="status-item" *ngIf="selectedCell">Cell: {{ selectedCell }}</span>
                <span class="status-item" style="margin-left:auto;">Ready</span>
            </div>

        </div>
    `
})
export class SheetTabsComponent implements OnInit {
    @ViewChild('tabBar') tabBarRef!: ElementRef<HTMLElement>;
    @ViewChild('renameInput') renameInputRef!: ElementRef<HTMLInputElement>;

    tabs: SheetTab[] = [];
    activeTabId: string = '';
    editingName: string = '';
    selectedCell: string = '';

    // Grid
    columns: string[] = [];
    rows: number[] = [];

    // Drag state
    dragTabId: string | null = null;
    dragOverTabId: string | null = null;

    // Context menu
    contextMenu = {
        visible: false,
        x: 0,
        y: 0,
        tab: null as SheetTab | null
    };

    tabColors = ['#E06C75', '#E5C07B', '#98C379', '#56B6C2', '#61AFEF', '#C678DD', '#FF9057'];

    private tabCounter = 1;

    constructor(
        private confirmationService: ConfirmationService,
        private messageService: MessageService,
        private cdr: ChangeDetectorRef
    ) {}

    ngOnInit() {
        // Build columns A–Z
        this.columns = Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i));
        // Build 50 rows
        this.rows = Array.from({ length: 50 }, (_, i) => i + 1);

        // Default tabs like Excel
        this.addDefaultTabs();
    }

    get activeTab(): SheetTab | undefined {
        return this.tabs.find(t => t.id === this.activeTabId);
    }

    // ── Tab creation ──────────────────────────────────────────────

    private generateId(): string {
        return 'tab_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6);
    }

    addDefaultTabs() {
        const defaults = ['Sheet1', 'Sheet2', 'Sheet3'];
        defaults.forEach(name => {
            const tab: SheetTab = { id: this.generateId(), name };
            this.tabs.push(tab);
        });
        this.activeTabId = this.tabs[0].id;
    }

    addTab(name?: string, afterId?: string) {
        const newTab: SheetTab = {
            id: this.generateId(),
            name: name || `Sheet${this.tabs.length + 1}`
        };

        if (afterId) {
            const idx = this.tabs.findIndex(t => t.id === afterId);
            this.tabs.splice(idx + 1, 0, newTab);
        } else {
            this.tabs.push(newTab);
        }

        this.activeTabId = newTab.id;
        this.messageService.add({ severity: 'success', summary: 'Sheet Created', detail: newTab.name, life: 1500 });

        setTimeout(() => this.scrollTabIntoView(newTab.id), 50);
    }

    insertTabBefore(tab: SheetTab) {
        const idx = this.tabs.findIndex(t => t.id === tab.id);
        const newTab: SheetTab = { id: this.generateId(), name: `Sheet${this.tabs.length + 1}` };
        this.tabs.splice(idx, 0, newTab);
        this.activeTabId = newTab.id;
        this.closeContextMenu();
    }

    insertTabAfter(tab: SheetTab) {
        this.addTab(undefined, tab.id);
        this.closeContextMenu();
    }

    duplicateTab(tab: SheetTab) {
        const idx = this.tabs.findIndex(t => t.id === tab.id);
        const newTab: SheetTab = {
            id: this.generateId(),
            name: tab.name + ' (2)',
            color: tab.color
        };
        this.tabs.splice(idx + 1, 0, newTab);
        this.activeTabId = newTab.id;
        this.closeContextMenu();
        this.messageService.add({ severity: 'info', summary: 'Duplicated', detail: newTab.name, life: 1500 });
    }

    // ── Tab selection ─────────────────────────────────────────────

    selectTab(tab: SheetTab) {
        if (tab.isEditing) return;
        this.activeTabId = tab.id;
        this.selectedCell = '';
    }

    // ── Rename ────────────────────────────────────────────────────

    startRename(tab: SheetTab) {
        this.tabs.forEach(t => t.isEditing = false);
        tab.isEditing = true;
        this.editingName = tab.name;
        this.activeTabId = tab.id;
        this.closeContextMenu();
        setTimeout(() => {
            const el = document.querySelector('.tab-name-input') as HTMLInputElement;
            if (el) { el.focus(); el.select(); }
        }, 30);
    }

    finishRename(tab: SheetTab) {
        const trimmed = this.editingName.trim();
        if (trimmed && trimmed !== tab.name) {
            // Check for duplicate name
            const exists = this.tabs.some(t => t.id !== tab.id && t.name === trimmed);
            if (exists) {
                this.messageService.add({ severity: 'warn', summary: 'Duplicate Name', detail: `"${trimmed}" already exists.`, life: 2500 });
            } else {
                tab.name = trimmed;
            }
        }
        tab.isEditing = false;
        this.cdr.detectChanges();
    }

    cancelRename(tab: SheetTab) {
        tab.isEditing = false;
    }

    // ── Delete ────────────────────────────────────────────────────

    confirmDelete(tab: SheetTab) {
        if (this.tabs.length <= 1) {
            this.messageService.add({ severity: 'warn', summary: 'Cannot Delete', detail: 'A workbook must contain at least one sheet.', life: 2500 });
            this.closeContextMenu();
            return;
        }
        this.closeContextMenu();
        this.confirmationService.confirm({
            message: `Delete sheet "<strong>${tab.name}</strong>"? This cannot be undone.`,
            header: 'Delete Sheet',
            icon: 'pi pi-exclamation-triangle',
            acceptLabel: 'Delete',
            rejectLabel: 'Cancel',
            acceptButtonStyleClass: 'p-button-danger',
            accept: () => this.deleteTab(tab)
        });
    }

    deleteTab(tab: SheetTab) {
        const idx = this.tabs.findIndex(t => t.id === tab.id);
        this.tabs.splice(idx, 1);
        if (this.activeTabId === tab.id) {
            this.activeTabId = this.tabs[Math.min(idx, this.tabs.length - 1)].id;
        }
        this.messageService.add({ severity: 'info', summary: 'Deleted', detail: `"${tab.name}" removed.`, life: 1500 });
    }

    // ── Tab color ─────────────────────────────────────────────────

    setTabColor(tab: SheetTab, color: string | null) {
        tab.color = color ?? undefined;
        this.closeContextMenu();
    }

    // ── Drag & drop reorder ───────────────────────────────────────

    onDragStart(event: DragEvent, tab: SheetTab) {
        this.dragTabId = tab.id;
        event.dataTransfer?.setData('text/plain', tab.id);
    }

    onDragOver(event: DragEvent, tab: SheetTab) {
        event.preventDefault();
        if (tab.id !== this.dragTabId) {
            this.dragOverTabId = tab.id;
        }
    }

    onDragLeave() {
        this.dragOverTabId = null;
    }

    onDrop(event: DragEvent, targetTab: SheetTab) {
        event.preventDefault();
        if (!this.dragTabId || this.dragTabId === targetTab.id) return;

        const fromIdx = this.tabs.findIndex(t => t.id === this.dragTabId);
        const toIdx = this.tabs.findIndex(t => t.id === targetTab.id);

        const [moved] = this.tabs.splice(fromIdx, 1);
        this.tabs.splice(toIdx, 0, moved);

        this.onDragEnd();
    }

    onDragEnd() {
        this.dragTabId = null;
        this.dragOverTabId = null;
    }

    // ── Context menu ──────────────────────────────────────────────

    openContextMenu(event: MouseEvent, tab: SheetTab) {
        event.preventDefault();
        event.stopPropagation();
        this.contextMenu = { visible: true, x: event.clientX, y: event.clientY, tab };
    }

    closeContextMenu() {
        this.contextMenu.visible = false;
    }

    // ── Grid interaction ──────────────────────────────────────────

    selectCell(row: number, col: string) {
        this.selectedCell = row + '-' + col;
    }

    // ── Scroll tabs ───────────────────────────────────────────────

    scrollTabs(delta: number) {
        if (this.tabBarRef?.nativeElement) {
            this.tabBarRef.nativeElement.scrollLeft += delta;
        }
    }

    scrollTabIntoView(tabId: string) {
        const el = document.querySelector(`[data-tabid="${tabId}"]`) as HTMLElement;
        if (el) el.scrollIntoView({ behavior: 'smooth', inline: 'nearest' });
    }
}